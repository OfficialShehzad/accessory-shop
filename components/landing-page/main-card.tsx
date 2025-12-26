import React from 'react'
import { CometCard } from '../ui/comet-card'
import { ImagePlayer } from '../systaliko-ui/blocks/image-player';
import Image from 'next/image';

const MainCard = () => {
    const IMAGES = [
        '/images/keychain1.webp',
        '/images/keychain2.jpg',
        '/images/keychain3.avif',
        '/images/keychain4.avif',
    ];

    return (
        <CometCard className="w-min mx-auto md:mx-0 my-5" rotateDepth={5} translateDepth={1}>
            <button
                type="button"
                className="flex w-80 cursor-pointer flex-col items-stretch rounded-[16px] border-0 bg-transparent p-2"
                aria-label="product slideshow"
                style={{
                    transformStyle: "preserve-3d",
                    transform: "none",
                    opacity: 1,
                }}
            >
                <div className="mx-2 flex-1">
                    <div className="relative mt-2 aspect-[3/4] w-full">
                        <ImagePlayer
                            images={IMAGES}
                            interval={3000}
                            renderImage={(src) => (
                                <Image
                                    src={src}
                                    fill
                                    priority
                                    quality={90}
                                    sizes="(max-width: 768px) 100vw, 400px"
                                    alt="showcase"
                                    placeholder="blur"
                                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDABQODxIPDRQSEBIXFRQdHx4dHRsdHR4dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR3/2wBDAR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR3/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                                    className="absolute inset-0 h-full w-full rounded-[16px] bg-[#000000] object-cover"
                                />
                            )}
                        />
                    </div>
                </div>
                <div className="mt-2 flex flex-shrink-0 items-center justify-between p-4 font-mono text-white">
                    <div className="text-xs">Product Slideshow</div>
                </div>
            </button>
        </CometCard>
    )
}

export default MainCard