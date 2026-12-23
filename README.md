# Cover Craft

Cover Craft is a full-stack web app for creating blog covers and social media carousels.

I built the interface with React, Next.js, and TypeScript, wrote the API and image generator in Go, and automated deployments to Azure.

[Try Cover Craft](https://cover-craft-ui.azurewebsites.net/) · [Read the docs](./docs/README.md)

![Go](https://img.shields.io/badge/Go-00ADD8.svg?style=for-the-badge&logo=Go&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000.svg?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6.svg?style=for-the-badge&logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-116149.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![Terraform](https://img.shields.io/badge/Terraform-623CE4.svg?style=for-the-badge&logo=terraform&logoColor=white)
![Azure](https://img.shields.io/badge/Azure-0078D4.svg?style=for-the-badge)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF.svg?style=for-the-badge&logo=GitHub-Actions&logoColor=white)

## Why Cover Craft?

I built Cover Craft to quickly create cover images for my blog posts. Later, I added carousels so I could share the key points from those posts on social media. What started as a project on Azure has become part of how I publish and share my work.

## How It Works

A single cover takes one request. A carousel needs an image for every slide plus a PDF. I moved that work into a background queue so the interface stays responsive while the files are being created.

The Go API returns a job ID. The Next.js app uses it to check progress through the API and show download links when the files are ready.

```mermaid
flowchart TD
    UI["Next.js interface"] --> API["Go API"]
    API -->|Cover| File["PNG download"]
    API -->|Carousel| Queue["Azure Queue Storage"]
    Queue --> Worker["Go background worker"]
    Worker --> Slides["PNG slides and PDF"]
    Worker -->|Updates status| DB["MongoDB"]
    API -.->|Checks status| DB
```

### Deployment to Azure

```mermaid
flowchart TD
    A["Push to main"] --> B["GitHub Actions"]
    B --> C["Terraform updates Azure resources"]
    C --> D["Deploy Next.js to Azure App Service"]
    C --> E["Deploy Go to Azure Functions"]
```

## Local Development

You’ll need Git, Make, and either Podman or Docker.

```bash
git clone https://github.com/victoriacheng15/cover-craft.git
cd cover-craft
make dev-build
make dev-run
```
