import Link from "next/link";
import { MainLayout } from "@/components/layouts";

export default function LandingPage() {
	return (
		<MainLayout>
			<div className="mx-auto max-w-5xl space-y-16 pb-12 md:space-y-24">
				<section className="grid items-center gap-10 pt-8 md:grid-cols-2 md:pt-16">
					<div>
						<p className="mb-4 text-sm font-bold uppercase tracking-widest text-emerald-800">
							A project by Victoria Cheng
						</p>
						<h2 className="text-4xl font-bold tracking-tight text-gray-900 md:text-6xl">
							Make something worth sharing.
						</h2>
						<p className="mt-6 text-lg leading-relaxed text-gray-700">
							Create blog covers and social media carousels without setting up a
							design tool.
						</p>
						<div className="mt-8 flex flex-wrap gap-3">
							<Link
								href="/generate"
								className="rounded-lg bg-emerald-800 px-6 py-3 font-bold text-white hover:bg-emerald-900"
							>
								Start creating →
							</Link>
							<a
								href="https://github.com/victoriacheng15/cover-craft"
								target="_blank"
								rel="noopener noreferrer"
								className="rounded-lg border border-emerald-800 px-6 py-3 font-bold text-emerald-900 hover:bg-emerald-200"
							>
								View source ↗
							</a>
						</div>
					</div>
					<div className="rounded-2xl bg-emerald-900 p-6 shadow-xl md:p-9">
						<div className="rounded-xl border border-emerald-600 bg-emerald-800 p-6 text-emerald-50 md:p-8">
							<p className="text-xs font-bold uppercase tracking-widest text-emerald-200">
								Your next idea
							</p>
							<p className="mt-12 text-3xl font-bold leading-tight md:text-4xl">
								Good ideas deserve a great cover.
							</p>
							<div className="mt-10 h-1 w-16 rounded bg-emerald-300" />
						</div>
						<p className="mt-4 text-xs text-emerald-100">
							An illustration of what you can create
						</p>
					</div>
				</section>
				<section className="grid gap-5 border-t border-emerald-300 pt-10 md:grid-cols-3 md:gap-10">
					<p className="text-sm font-bold uppercase tracking-widest text-emerald-800">
						The story
					</p>
					<div className="md:col-span-2">
						<h2 className="text-3xl font-bold tracking-tight">
							Built for the way I publish.
						</h2>
						<p className="mt-4 text-lg leading-relaxed text-gray-700">
							I built Cover Craft to quickly create cover images for my blog
							posts. Later, I added carousels so I could share the key points
							from those posts on social media. What started as a project on
							Azure has become part of how I publish and share my work.
						</p>
					</div>
				</section>
				<section className="rounded-2xl bg-white/80 p-7 shadow-sm md:p-10">
					<p className="text-sm font-bold uppercase tracking-widest text-emerald-800">
						An engineering decision
					</p>
					<div className="mt-5 grid gap-8 md:grid-cols-2 md:gap-12">
						<div>
							<h2 className="text-3xl font-bold tracking-tight">
								Making room for bigger jobs.
							</h2>
							<p className="mt-4 leading-relaxed text-gray-700">
								A single cover takes one request. A carousel needs an image for
								every slide plus a PDF, so I moved that work into a background
								queue to keep the interface responsive.
							</p>
						</div>
						<div className="rounded-xl bg-emerald-950 p-6 text-emerald-50">
							<p className="text-sm font-bold text-emerald-300">HOW IT WORKS</p>
							<ol className="mt-4 space-y-4 text-sm leading-relaxed">
								<li>
									<strong>01 · Submit</strong> — The Go API accepts the carousel
									and returns a job ID.
								</li>
								<li>
									<strong>02 · Process</strong> — A worker generates the slides
									and PDF from the queue.
								</li>
								<li>
									<strong>03 · Download</strong> — The app checks progress and
									shows the files when ready.
								</li>
							</ol>
						</div>
					</div>
				</section>
				<section className="grid gap-5 border-t border-emerald-300 pt-10 md:grid-cols-3 md:gap-10">
					<p className="text-sm font-bold uppercase tracking-widest text-emerald-800">
						Under the hood
					</p>
					<div className="md:col-span-2">
						<h2 className="text-3xl font-bold tracking-tight">
							Built end to end.
						</h2>
						<p className="mt-4 text-lg leading-relaxed text-gray-700">
							I built the interface with React, Next.js, and TypeScript, wrote
							the API and image generator in Go, and automated deployments to
							Azure. Carousel jobs use Azure Queue Storage and MongoDB to track
							progress.
						</p>
						<div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-bold text-emerald-900">
							<a
								className="underline underline-offset-4"
								href="https://github.com/victoriacheng15/cover-craft/blob/main/docs/README.md"
								target="_blank"
								rel="noopener noreferrer"
							>
								Read the project docs ↗
							</a>
							<Link className="underline underline-offset-4" href="/evolution">
								Explore the evolution →
							</Link>
							<Link className="underline underline-offset-4" href="/analytics">
								View analytics →
							</Link>
						</div>
					</div>
				</section>
			</div>
		</MainLayout>
	);
}
