window.courseChecks={
 "lessons-module-01-foundations-lesson-01-what-is-machine-learning.html": [
  "quizzes-module-01-foundations-lesson-01-quiz.html",
  "A spam filter fitted to labelled examples uses machine learning.",
  "Every rule written by a programmer is a trained model.",
  "Training estimates behaviour from data. A fixed rule can run without training."
 ],
 "lessons-module-01-foundations-lesson-02-features-targets-parameters-hyperparameters.html": [
  "quizzes-module-01-foundations-lesson-02-quiz.html",
  "A weight learned during training is a parameter.",
  "The target is always an input available at prediction time.",
  "The target is what we want to predict. Weights are fitted from examples."
 ],
 "lessons-module-01-foundations-lesson-03-regression-vs-classification.html": [
  "quizzes-module-01-foundations-lesson-03-quiz.html",
  "Predicting a product category is classification.",
  "Predicting tomorrow’s temperature in degrees is classification.",
  "Categories call for classification. A numeric temperature estimate is regression."
 ],
 "lessons-module-01-foundations-lesson-04-training-validation-testing.html": [
  "quizzes-module-01-foundations-lesson-04-quiz.html",
  "Use validation data to choose a model.",
  "Choose the best threshold on the final test set.",
  "Selecting a threshold uses label information. Reserve the test set for the frozen decision."
 ],
 "lessons-module-01-foundations-lesson-05-underfitting-overfitting.html": [
  "quizzes-module-01-foundations-lesson-05-quiz.html",
  "A large training advantage over validation can signal overfitting.",
  "Increasing complexity always improves generalisation.",
  "Extra capacity can capture training noise. Check both learning curves."
 ],
 "lessons-module-01-foundations-lesson-06-how-models-learn.html": [
  "quizzes-module-01-foundations-lesson-06-quiz.html",
  "Training can change the slope of a fitted line.",
  "A lower training loss guarantees a lower future loss.",
  "The optimiser uses the training objective. Generalisation needs independent evidence."
 ],
 "lessons-module-01-foundations-lesson-07-loss-functions.html": [
  "quizzes-module-01-foundations-lesson-07-quiz.html",
  "Under MAE, a miss of four contributes twice as much as a miss of two.",
  "A miss of four contributes only twice as much squared error as a miss of two.",
  "Absolute errors are 4 and 2. Squared errors are 16 and 4."
 ],
 "lessons-module-01-foundations-lesson-08-gradient-descent.html": [
  "quizzes-module-01-foundations-lesson-08-quiz.html",
  "A positive scalar gradient points toward increasing loss locally.",
  "Gradient descent adds a positive multiple of the gradient.",
  "Descent subtracts the gradient scaled by the learning rate."
 ],
 "lessons-module-01-foundations-lesson-09-evaluation-metrics.html": [
  "quizzes-module-01-foundations-lesson-09-quiz.html",
  "With 8 true positives and 2 false positives, precision is 80%.",
  "Those two counts alone also determine recall.",
  "Recall requires the number of missed positives. Precision uses the flagged cases."
 ],
 "lessons-module-01-foundations-lesson-10-first-model-properly.html": [
  "quizzes-module-01-foundations-lesson-10-quiz.html",
  "A baseline shows what a simple alternative achieves.",
  "A cancellation date recorded after churn is a valid predictor of that churn.",
  "Prediction features must exist at the decision time. Compare with a baseline under the same boundary."
 ],
 "lessons-module-02-classical-ml-lesson-01-linear-regression.html": [
  "quizzes-module-02-classical-ml-lesson-01-quiz.html",
  "A prediction of 12 and observation of 15 give a residual of 3.",
  "A fitted coefficient establishes a causal effect.",
  "Observed minus predicted gives the residual. Association alone cannot establish causation."
 ],
 "lessons-module-02-classical-ml-lesson-02-logistic-regression.html": [
  "quizzes-module-02-classical-ml-lesson-02-quiz.html",
  "A zero logit corresponds to probability 0.5.",
  "Moving a decision threshold refits the logistic weights.",
  "The sigmoid maps zero to one half. Thresholds act on fitted scores."
 ],
 "lessons-module-02-classical-ml-lesson-03-feature-engineering-pipelines.html": [
  "quizzes-module-02-classical-ml-lesson-03-quiz.html",
  "Imputation statistics belong inside training folds.",
  "Wrapping a future outcome in a pipeline prevents leakage.",
  "Fold-local fitting protects preprocessing. Future information still requires a feature audit."
 ],
 "lessons-module-02-classical-ml-lesson-04-regularization.html": [
  "quizzes-module-02-classical-ml-lesson-04-quiz.html",
  "Lasso can set coefficients exactly to zero.",
  "Increasing Ridge alpha weakens its penalty.",
  "L1 can induce sparsity. Larger Ridge alpha penalises large weights more strongly."
 ],
 "lessons-module-02-classical-ml-lesson-05-trees-random-forests.html": [
  "quizzes-module-02-classical-ml-lesson-05-quiz.html",
  "A pure classification leaf has zero Gini impurity.",
  "A random forest trains each tree to correct the previous tree.",
  "Forests average randomised trees. Sequential corrections describe boosting."
 ],
 "lessons-module-02-classical-ml-lesson-06-gradient-boosting.html": [
  "quizzes-module-02-classical-ml-lesson-06-quiz.html",
  "A learning rate of 0.1 turns a correction of 20 into an update of 2.",
  "The test set is a suitable early-stopping monitor.",
  "The update scales by the learning rate. Stopping time is a development choice."
 ],
 "lessons-module-02-classical-ml-lesson-07-knn-svm.html": [
  "quizzes-module-02-classical-ml-lesson-07-quiz.html",
  "Changing units can change nearest neighbours.",
  "Increasing k always produces a more flexible boundary.",
  "Distances depend on units. More neighbours usually smooth local decisions."
 ],
 "lessons-module-02-classical-ml-lesson-08-cross-validation-tuning.html": [
  "quizzes-module-02-classical-ml-lesson-08-quiz.html",
  "Four folds and three candidates require twelve fold fits.",
  "Stratifying rows guarantees that customers never cross folds.",
  "The fit count multiplies candidates by folds. Repeated customers require grouping."
 ],
 "lessons-module-02-classical-ml-lesson-09-class-imbalance.html": [
  "quizzes-module-02-classical-ml-lesson-09-quiz.html",
  "An always-negative classifier can achieve 99% accuracy at 1% prevalence.",
  "Raising a threshold on fixed scores can increase recall.",
  "Raising the threshold removes or retains flagged cases. It cannot recover a missed positive."
 ],
 "lessons-module-02-classical-ml-lesson-10-clustering-pca.html": [
  "quizzes-module-02-classical-ml-lesson-10-quiz.html",
  "PCA can discard a low-variance predictive feature.",
  "Lower inertia alone proves a better choice of cluster count.",
  "PCA targets variance. Adding clusters can lower inertia even without meaningful groups."
 ],
 "lessons-module-02-classical-ml-lesson-11-explainability.html": [
  "quizzes-module-02-classical-ml-lesson-11-quiz.html",
  "Permutation importance depends on the chosen metric.",
  "A large SHAP attribution proves causality.",
  "Both methods describe model behaviour under assumptions. Neither isolates a causal effect."
 ],
 "lessons-module-02-classical-ml-lesson-12-model-comparison-capstone.html": [
  "quizzes-module-02-classical-ml-lesson-12-quiz.html",
  "Comparing candidates on identical folds helps isolate model differences.",
  "The best score in a large search is an unbiased final estimate.",
  "Selection can favour validation noise. Use an independent final evaluation."
 ],
 "lessons-module-03-deep-learning-lesson-01-neurons-tensor-shapes.html": [
  "quizzes-module-03-deep-learning-lesson-01-quiz.html",
  "A dense layer from three inputs to four outputs has 16 parameters including biases.",
  "Doubling the batch doubles the number of fitted weights.",
  "Twelve weights and four biases are shared across examples."
 ],
 "lessons-module-03-deep-learning-lesson-02-activations.html": [
  "quizzes-module-03-deep-learning-lesson-02-quiz.html",
  "An activation between layers can enable nonlinear boundaries.",
  "Stacking affine layers alone can solve XOR.",
  "Affine compositions remain affine. XOR needs a nonlinear representation."
 ],
 "lessons-module-03-deep-learning-lesson-03-outputs-losses.html": [
  "quizzes-module-03-deep-learning-lesson-03-quiz.html",
  "Binary cross entropy with logits expects raw scores.",
  "Applying sigmoid before a logits loss improves stability.",
  "The combined loss already handles the sigmoid transformation internally."
 ],
 "lessons-module-03-deep-learning-lesson-04-backpropagation.html": [
  "quizzes-module-03-deep-learning-lesson-04-quiz.html",
  "Bias gradients sum contributions across rows.",
  "Backpropagation itself performs the optimiser step.",
  "Backpropagation accumulates derivatives. The optimiser applies updates."
 ],
 "lessons-module-03-deep-learning-lesson-05-numpy-network.html": [
  "quizzes-module-03-deep-learning-lesson-05-quiz.html",
  "A 2–8–1 dense network with biases contains 33 parameters.",
  "Selecting the lowest validation loss necessarily stops training early.",
  "16 + 8 + 8 + 1 gives 33. Checkpoint selection can occur after the full budget."
 ],
 "lessons-module-03-deep-learning-lesson-06-optimization.html": [
  "quizzes-module-03-deep-learning-lesson-06-quiz.html",
  "103 rows in batches of 32 give four updates per epoch if the last batch is kept.",
  "Equal epochs always mean equal update counts.",
  "The final seven rows form a partial batch. Changing batch size changes the number of steps."
 ],
 "lessons-module-03-deep-learning-lesson-07-pytorch-training.html": [
  "quizzes-module-03-deep-learning-lesson-07-quiz.html",
  "PyTorch accumulates gradients unless cleared.",
  "Calling eval disables gradient recording.",
  "Evaluation mode changes layer behaviour. Use no_grad to disable recording."
 ],
 "lessons-module-03-deep-learning-lesson-08-regularization-diagnostics.html": [
  "quizzes-module-03-deep-learning-lesson-08-quiz.html",
  "Dropout is inactive during ordinary evaluation.",
  "A reference to mutable weights preserves the best checkpoint.",
  "Copy the state to keep it independent of later optimiser steps."
 ],
 "lessons-module-03-deep-learning-lesson-09-convolutional-networks.html": [
  "quizzes-module-03-deep-learning-lesson-09-quiz.html",
  "A shared convolution filter can detect a pattern at several positions.",
  "Increasing image width doubles a fixed convolution layer’s weights.",
  "The same kernel is applied across spatial locations."
 ],
 "lessons-module-03-deep-learning-lesson-10-recurrent-networks.html": [
  "quizzes-module-03-deep-learning-lesson-10-quiz.html",
  "An RNN reuses transition weights across time.",
  "Randomly splitting overlapping time windows guarantees a fair forecast test.",
  "Shared timeline segments can leak information. Split before constructing windows."
 ],
 "lessons-module-03-deep-learning-lesson-11-lstm-memory.html": [
  "quizzes-module-03-deep-learning-lesson-11-quiz.html",
  "The forget gate controls retention of previous cell content.",
  "An LSTM guarantees perfect recall of arbitrarily long sequences.",
  "Gates regulate information flow but can discard information."
 ],
 "lessons-module-03-deep-learning-lesson-12-numpy-pytorch-capstone.html": [
  "quizzes-module-03-deep-learning-lesson-12-quiz.html",
  "Matching gradients strengthens an implementation comparison.",
  "Identical accuracy proves two networks have identical weights.",
  "Many different scores and weights can yield the same thresholded decisions."
 ],
 "lessons-module-04-transformers-lesson-01-tokens.html": [
  "quizzes-module-04-transformers-lesson-01-quiz.html",
  "The UTF-8 spelling of precomposed café takes five bytes.",
  "One token always corresponds to one word.",
  "The accented letter takes two bytes. Token boundaries depend on the tokenizer."
 ],
 "lessons-module-04-transformers-lesson-02-embeddings.html": [
  "quizzes-module-04-transformers-lesson-02-quiz.html",
  "A 100 by 8 embedding table holds 800 scalars.",
  "Adjacent token IDs necessarily encode related meanings.",
  "IDs select rows. Relationships depend on the learned vectors."
 ],
 "lessons-module-04-transformers-lesson-03-cosine.html": [
  "quizzes-module-04-transformers-lesson-03-quiz.html",
  "Positive rescaling preserves cosine for nonzero vectors.",
  "A zero vector has a well-defined cosine direction.",
  "Normalisation cancels positive scale. A zero vector has no direction."
 ],
 "lessons-module-04-transformers-lesson-04-semantic-search.html": [
  "quizzes-module-04-transformers-lesson-04-quiz.html",
  "A low-rank projection can connect terms with shared contexts.",
  "An unseen word always gets a useful vector in a fixed count vocabulary.",
  "Known terms can share latent directions. An all-unknown query calls for abstention."
 ],
 "lessons-module-04-transformers-lesson-05-position.html": [
  "quizzes-module-04-transformers-lesson-05-quiz.html",
  "Position information can distinguish reversed sequences.",
  "Adding position vectors and immediately averaging always preserves order.",
  "A sum separates word and position contributions unless they interact first."
 ],
 "lessons-module-04-transformers-lesson-06-attention.html": [
  "quizzes-module-04-transformers-lesson-06-quiz.html",
  "Attention weights determine how values are mixed.",
  "Doubling value width doubles the number of query-key scores.",
  "The score grid depends on query and key counts. Values determine output width."
 ],
 "lessons-module-04-transformers-lesson-07-causal-heads.html": [
  "quizzes-module-04-transformers-lesson-07-quiz.html",
  "A causal mask blocks future keys.",
  "Doubling sequence length only doubles a dense self-attention grid.",
  "Both grid axes double, giving four times as many entries."
 ],
 "lessons-module-04-transformers-lesson-08-decoder.html": [
  "quizzes-module-04-transformers-lesson-08-quiz.html",
  "Residual addition requires compatible shapes.",
  "The position-wise feed-forward network directly mixes different tokens.",
  "Attention mixes positions. The feed-forward network transforms each position separately."
 ],
 "lessons-module-04-transformers-lesson-09-pretraining.html": [
  "quizzes-module-04-transformers-lesson-09-quiz.html",
  "Next-token targets are shifted by one position.",
  "Perplexity is zero when mean cross entropy is zero.",
  "Perplexity is the exponential of mean log loss. The exponential of zero is one."
 ],
 "lessons-module-04-transformers-lesson-10-alignment.html": [
  "quizzes-module-04-transformers-lesson-10-quiz.html",
  "Preferences can reward verbosity even if accuracy stays flat.",
  "Fitting a reward model completes reinforcement learning from human feedback.",
  "The reward model estimates preferences. Policy optimisation is another stage."
 ],
 "lessons-module-04-transformers-lesson-11-inference.html": [
  "quizzes-module-04-transformers-lesson-11-quiz.html",
  "Positive temperature scaling preserves the top logit’s rank.",
  "Four-bit weights guarantee four times less total runtime memory than 16-bit weights.",
  "Cache, metadata and activations also occupy memory."
 ],
 "lessons-module-04-transformers-lesson-12-tiny-transformer.html": [
  "quizzes-module-04-transformers-lesson-12-quiz.html",
  "Exact sequence match requires every generated symbol to agree.",
  "Teacher-forced token accuracy always equals free-generation sequence accuracy.",
  "Generated mistakes can affect later predictions. Teacher forcing supplies correct prefixes."
 ],
 "lessons-module-05-ai-engineering-lesson-01-runtime.html": [
  "quizzes-module-05-ai-engineering-lesson-01-quiz.html",
  "Time to first token includes waiting experienced by the client.",
  "The fastest warm single request guarantees the best throughput under load.",
  "Concurrency changes queueing and resource use."
 ],
 "lessons-module-05-ai-engineering-lesson-02-contracts.html": [
  "quizzes-module-05-ai-engineering-lesson-02-quiz.html",
  "A syntactically valid JSON object can contain a false claim.",
  "A timeout proves the server never acted.",
  "Parsing checks syntax. After a timeout the outcome may still be unknown."
 ],
 "lessons-module-05-ai-engineering-lesson-03-chunks.html": [
  "quizzes-module-05-ai-engineering-lesson-03-quiz.html",
  "Chunk overlap can duplicate evidence in the context.",
  "A fixed character limit guarantees a fixed token count.",
  "Token counts depend on the tokenizer. Overlap repeats text."
 ],
 "lessons-module-05-ai-engineering-lesson-04-retrieval.html": [
  "quizzes-module-05-ai-engineering-lesson-04-quiz.html",
  "Exact nearest-neighbour search can return an irrelevant document.",
  "An embedding model can always be swapped without rebuilding stored vectors.",
  "Exactness concerns scores. Changed vector spaces may require re-embedding."
 ],
 "lessons-module-05-ai-engineering-lesson-05-rerank.html": [
  "quizzes-module-05-ai-engineering-lesson-05-quiz.html",
  "Reranking can improve the order of retrieved passages.",
  "A reranker can recover any document missing from its candidate list.",
  "A reranker only scores the candidates it receives."
 ],
 "lessons-module-05-ai-engineering-lesson-06-assistant.html": [
  "quizzes-module-05-ai-engineering-lesson-06-quiz.html",
  "A valid citation can still fail to support the answer.",
  "Returning a source ID proves every generated claim.",
  "Inspect the actual passage against each claim."
 ],
 "lessons-module-05-ai-engineering-lesson-07-tools.html": [
  "quizzes-module-05-ai-engineering-lesson-07-quiz.html",
  "The host should validate tool arguments before execution.",
  "A model proposal automatically grants permission to act.",
  "The application controls permissions and execution."
 ],
 "lessons-module-05-ai-engineering-lesson-08-memory.html": [
  "quizzes-module-05-ai-engineering-lesson-08-quiz.html",
  "A summary can omit an important exception.",
  "A global preference shared across users always preserves privacy.",
  "Keep memory scoped to its owner and retain relevant source context."
 ],
 "lessons-module-05-ai-engineering-lesson-09-graphs.html": [
  "quizzes-module-05-ai-engineering-lesson-09-quiz.html",
  "Retries should consume an enforced budget.",
  "Restoring a checkpoint guarantees an external write cannot repeat.",
  "A resumed operation can replay work. Stable operation IDs help reconcile side effects."
 ],
 "lessons-module-05-ai-engineering-lesson-10-mcp.html": [
  "quizzes-module-05-ai-engineering-lesson-10-quiz.html",
  "An MCP request ID correlates a request and response.",
  "Discovering a tool automatically executes it.",
  "Discovery lists operations. Execution needs a separate authorised call."
 ],
 "lessons-module-05-ai-engineering-lesson-11-evaluation.html": [
  "quizzes-module-05-ai-engineering-lesson-11-quiz.html",
  "An assistant can inflate precision by refusing hard questions.",
  "Two policies with equal overall accuracy must have equal coverage.",
  "Compare supported answers, refusals and coverage separately."
 ],
 "lessons-module-05-ai-engineering-lesson-12-agent.html": [
  "quizzes-module-05-ai-engineering-lesson-12-quiz.html",
  "A step limit can stop an agent that keeps changing arguments.",
  "A completed tool trace guarantees the final answer reports every result correctly.",
  "A planner can misstate observations. Compare its answer against the trace."
 ],
 "lessons-module-06-production-lesson-01-contract.html": [
  "quizzes-module-06-production-lesson-01-quiz.html",
  "Queue depth at submission can be an input for waiting time.",
  "Job completion minus submission measures only the wait before processing.",
  "Queue wait ends when processing begins. Completion also includes service time."
 ],
 "lessons-module-06-production-lesson-02-serving.html": [
  "quizzes-module-06-production-lesson-02-quiz.html",
  "A nightly report can suit batch inference.",
  "Average demand alone guarantees acceptable tail latency.",
  "Bursts and slow requests create queues even at acceptable average load."
 ],
 "lessons-module-06-production-lesson-03-features.html": [
  "quizzes-module-06-production-lesson-03-quiz.html",
  "A late event can cause leakage even if its event time precedes prediction.",
  "Event time and availability time are always identical.",
  "Only use events the serving system could actually know at the cutoff."
 ],
 "lessons-module-06-production-lesson-04-registry.html": [
  "quizzes-module-06-production-lesson-04-quiz.html",
  "Logging the resolved model version helps reproduce a release.",
  "A registry alias always points to the same version.",
  "An alias can be reassigned. Record the version used."
 ],
 "lessons-module-06-production-lesson-05-docker.html": [
  "quizzes-module-06-production-lesson-05-quiz.html",
  "A running container is an instance of an image.",
  "A moving base image tag guarantees identical future builds.",
  "A digest identifies the exact image content."
 ],
 "lessons-module-06-production-lesson-06-release.html": [
  "quizzes-module-06-production-lesson-06-quiz.html",
  "A failing subgroup can block release despite improved mean error.",
  "A missing evaluation metric proves a release passed.",
  "A release gate needs measured evidence for all required checks."
 ],
 "lessons-module-06-production-lesson-07-canary.html": [
  "quizzes-module-06-production-lesson-07-quiz.html",
  "A canary exposes a subset of users to the candidate.",
  "Shadow predictions normally control user-facing decisions.",
  "Shadow evaluation observes candidate outputs while the current model still answers."
 ],
 "lessons-module-06-production-lesson-08-observability.html": [
  "quizzes-module-06-production-lesson-08-quiz.html",
  "Delayed labels can bias recent error estimates.",
  "A successful HTTP response proves an accurate prediction.",
  "Join predictions to mature outcomes to evaluate quality."
 ],
 "lessons-module-06-production-lesson-09-drift.html": [
  "quizzes-module-06-production-lesson-09-quiz.html",
  "Input drift can occur while predictions remain accurate.",
  "Stable input distributions guarantee stable errors.",
  "The relationship between inputs and outcomes can change independently."
 ],
 "lessons-module-06-production-lesson-10-gpu.html": [
  "quizzes-module-06-production-lesson-10-quiz.html",
  "Replicas can serve separate requests in parallel.",
  "Tensor parallelism eliminates communication between devices.",
  "Splitting calculations requires coordination and data transfers."
 ],
 "lessons-module-06-production-lesson-11-architecture.html": [
  "quizzes-module-06-production-lesson-11-quiz.html",
  "Current policy documents can support retrieval-based answers.",
  "Fine-tuning guarantees every answer reflects today’s policy.",
  "Retrieve the current version and verify support against the evidence."
 ],
 "lessons-module-06-production-lesson-12-capstone.html": [
  "quizzes-module-06-production-lesson-12-quiz.html",
  "Three unusual inputs out of ten exceed a strict 20% trigger.",
  "A range alert alone proves the latest software release caused the incident.",
  "A threshold flags investigation. Attribution needs outcome data and comparisons."
 ]
};
