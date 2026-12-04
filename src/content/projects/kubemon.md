---
title: kubemon
summary: Terminal UI that follows one Kubernetes release live, with rollout progress, pods by revision, events and logs in a single view. Supports Deployments and Argo Rollouts.
stack: [Go, Kubernetes, Argo Rollouts, TUI, GoReleaser]
year: 2026
repo: https://github.com/seneralkan/kubemon
image: https://raw.githubusercontent.com/seneralkan/kubemon/HEAD/docs/demo.gif
imageAlt: kubemon in a terminal following a canary release of payments/checkout, with the rollout step and weight, pods grouped by canary and stable revision, recent events and logs from the new pod
imageWidth: 1000
imageHeight: 1120
featured: true
order: 2
---

During a deploy you usually juggle `kubectl get pods -w`, `kubectl describe`, `kubectl logs` and the Argo dashboard. kubemon shows all of it for one release, live, in one screen.

## What it shows

- **Rollout progress** for Deployments and Argo Rollouts. Canary releases show the current step, weight and pause state as a timeline. Blue-green releases show which revision the active and preview services route to, and count down to auto-promotion.
- **AnalysisRuns**, one card per run, with each metric's state, latest value and a sparkline of measurements. Without RBAC to read them, kubemon rebuilds their state from the Rollout status and events.
- **Pods grouped by revision**, with kubectl-accurate status such as `CrashLoopBackOff`, restarts with the last termination reason (`OOMKilled, exit 137`) and why a pod is not ready.
- **Events of the target only**, and **logs of the new revision's pods**, including a crashed container's previous logs.

It uses informers (watches) instead of polling, so changes appear as they happen.

## Install

```sh
brew tap seneralkan/tap
brew install --cask kubemon
```

`kubemon demo` runs a simulated Argo canary release in the real TUI, no cluster needed.
