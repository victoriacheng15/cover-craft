import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GenerationNav } from "./GenerationNav";

describe("GenerationNav", () => {
	it("renders Single Cover and Carousel Builder links", () => {
		render(<GenerationNav activeMode="single" />);

		const singleLink = screen.getByRole("link", { name: "Single Cover" });
		const carouselLink = screen.getByRole("link", { name: "Carousel Builder" });

		expect(singleLink).toBeInTheDocument();
		expect(singleLink).toHaveAttribute("href", "/generate");

		expect(carouselLink).toBeInTheDocument();
		expect(carouselLink).toHaveAttribute("href", "/generate/carousel");

		expect(
			screen.queryByRole("link", { name: "GIF Slideshow" }),
		).not.toBeInTheDocument();
	});

	it("highlights the active mode with aria-current", () => {
		render(<GenerationNav activeMode="carousel" />);

		const carouselLink = screen.getByRole("link", { name: "Carousel Builder" });
		expect(carouselLink).toHaveAttribute("aria-current", "page");

		const singleLink = screen.getByRole("link", { name: "Single Cover" });
		expect(singleLink).not.toHaveAttribute("aria-current");
	});
});
