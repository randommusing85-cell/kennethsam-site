from service import train, server, predict, monitor
from pathlib import Path
from threading import Thread
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from statistics import mean
import json

model=json.loads(Path(__file__).with_name("model.json").read_text())
assert model==train()
assert not monitor(10,2,0)["investigate"]
assert not monitor(9,9,0)["investigate"]
with server(model) as http:
    worker=Thread(target=http.serve_forever,daemon=True)
    worker.start()
    def call(path, row=None):
        data=json.dumps(row).encode() if row is not None else None
        req=Request("http://127.0.0.1:%s/"%http.server_port+path,data,{"Content-Type":"application/json"})
        with urlopen(req,timeout=3) as response:
            return json.load(response)
    try:
        assert call("health")["version"]==model["version"]
        for bad in [True,-1,1.2,"4",1001]:
            try:
                call("predict",{"depth":bad})
                raise AssertionError("accepted invalid input")
            except HTTPError as e:
                assert e.code==400
        for start,offset in [(0,0),(11,8)]:
            errors=[]
            baseline=[]
            for i in range(10):
                row={"depth":start+i}
                result=call("predict",row)
                assert result==predict(model,row)
                actual=5+2*(start+i)+offset+(-2 if i%2 else 2)
                errors.append(abs(actual-result["seconds"]))
                baseline.append(abs(actual-model["baseline"]))
            metrics=call("metrics")
            assert metrics["investigate"]==bool(start)
            assert metrics["rejected"]==5
            assert mean(errors)==(8 if start else 2)
            print("Window MAE",mean(errors),"constant MAE",mean(baseline),"cumulative",metrics)
    finally:
        http.shutdown()
        worker.join()
