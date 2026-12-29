"""Local teaching service. Predict processing time in seconds from queue depth."""
from http.server import BaseHTTPRequestHandler, HTTPServer
from statistics import mean
from pathlib import Path
import argparse, json, math

def train():
    # Two noisy observations at each depth. Fit ordinary least squares.
    pairs = [(x, 5 + 2*x + noise) for x in range(11) for noise in (-1, 1)]
    mx, my = (mean(column) for column in zip(*pairs))
    slope = sum((x-mx)*(y-my) for x,y in pairs)/sum((x-mx)**2 for x,y in pairs)
    return dict(version="queue-v1", slope=slope, intercept=my-slope*mx,
                train_max=max(x for x,y in pairs), baseline=my, schema=1)

def predict(model, row):
    if type(row) is not dict or set(row) != {"depth"}:
        raise ValueError("expected depth only")
    d = row["depth"]
    if type(d) is not int or not 0 <= d <= 1000:
        raise ValueError("depth must be an integer from 0 through 1000")
    return dict(seconds=model["intercept"]+model["slope"]*d,
                version=model["version"], outside_training=d>model["train_max"])

def monitor(n, outside, errors):
    rate = outside/n if n else None
    return dict(valid=n, rejected=errors, outside_rate=rate,
                investigate=n>=10 and rate>.2)

def server(model, host="127.0.0.1", port=0):
    class Handler(BaseHTTPRequestHandler):
        valid = outside = rejected = 0
        def send(self, code, obj):
            data=json.dumps(obj).encode()
            self.send_response(code)
            self.send_header("Content-Type","application/json")
            self.send_header("Content-Length",str(len(data)))
            self.end_headers()
            self.wfile.write(data)
        def do_GET(self):
            if self.path=="/metrics":
                self.send(200,monitor(self.valid,self.outside,self.rejected))
            elif self.path=="/health":
                self.send(200,{"version":model["version"]})
            else:
                self.send(404,{})
        def do_POST(self):
            if self.path!="/predict":
                return self.send(404,{})
            cls=type(self)
            try:
                n=int(self.headers.get("Content-Length","0"))
                if not 1<=n<=1024:
                    raise ValueError("invalid length")
                result=predict(model,json.loads(self.rfile.read(n)))
            except ValueError:
                cls.rejected+=1
                return self.send(400,{"error":"invalid depth payload"})
            cls.valid+=1
            cls.outside+=int(result["outside_training"])
            self.send(200,result)
        def log_message(self,*args):
            pass
    return HTTPServer((host,port),Handler)

if __name__=="__main__":
    cli=argparse.ArgumentParser()
    cli.add_argument("--host",default="127.0.0.1")
    cli.add_argument("--port",type=int,default=8765)
    opts=cli.parse_args()
    model=json.loads(Path(__file__).with_name("model.json").read_text())
    server(model,opts.host,opts.port).serve_forever()
