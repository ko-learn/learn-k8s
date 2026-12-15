# Learn Kubernetes

A website for learning Kubernetes in Indonesian. Each chapter provides a concise explanation, manifests and kubectl commands together with their expected output, and a summary.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build). The site is published at https://ko-learn.github.io/learn-k8s/.

## Running locally

```bash
npm install
npm run dev             # http://localhost:4321/learn-k8s/
npm run build           # output in dist/
npm run preview
npm run check:examples  # runs the examples in the lessons and compares their output
```

`check:examples` requires kubectl and Bash (Git Bash on Windows). It never contacts a cluster.

## Content structure

The lessons are located in `src/content/docs/`, with one folder per section:

| Folder | Topics |
|---|---|
| `getting-started/` | Introduction, setup with a local cluster, cluster architecture |
| `workloads/` | Pods, Deployments, labels and namespaces, Jobs and CronJobs |
| `networking/` | Services, Ingress |
| `configuration/` | ConfigMaps and Secrets, resources and probes, volumes |
| `operations/` | Debugging, scaling, Kustomize, Helm |
| `security/` | RBAC and service accounts, pod security and network policies |

The order of chapters in the sidebar is controlled by `sidebar.order` in each file's frontmatter.

## Deploying to GitHub Pages

1. Push this repository to GitHub under the name **`learn-k8s`**. The name must match `base` in `astro.config.mjs`.
2. In the repository settings, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to the `main` branch runs `.github/workflows/deploy.yml`, and the site is published at `https://<owner>.github.io/learn-k8s/`.

If the repository is renamed, update `base` in `astro.config.mjs` accordingly.
