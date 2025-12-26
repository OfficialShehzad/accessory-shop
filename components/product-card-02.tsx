"use client";

import {
	Card,
	CardContent,
	CardTitle,
	CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { LiquidButton } from "./animate-ui/primitives/buttons/liquid";
import { redirect } from "next/navigation";

export function ProductCardTwo({ productData }: any) {
	const [isFavorited, setIsFavorited] = useState(false);

	return (
		<Card
			className={cn(
				"w-full max-w-[290px] border-0 rounded-3xl not-prose p-0",
			)}
			onClick={() => redirect(`/products/${productData.name}`)}
		>
			<CardContent className="p-0 overflow-hidden">
				{/* Profile Image */}
				<div className="aspect-[3/2] h-full relative overflow-hidden">
					<img
						src={productData.profileImage}
						alt={productData.name}
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Profile Info */}
				<div className="p-6 -mt-12 z-10 relative bg-card rounded-t-3xl">
					{/* Name and Verification */}
					<div className="flex items-center justify-between gap-4 mb-4">
						<div>
							<CardTitle>{productData.name}</CardTitle>
							<CardDescription>{productData.category}</CardDescription>
						</div>

						<p className="text-2xl font-bold">${productData.price}</p>
					</div>

					{/* Follow Button */}
					<div className="flex items-center justify-between gap-2">
						<Button className="flex-1 cursor-pointer">Buy Now</Button>
						<Button
							size="icon"
							variant="outline"
							onClick={() => setIsFavorited(!isFavorited)}
						>
							<Heart
								className={cn(
									"w-6 h-6 transition-colors",
									isFavorited
										? "fill-red-500 text-red-500"
										: "text-muted-foreground hover:text-red-500",
								)}
							/>
						</Button>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
