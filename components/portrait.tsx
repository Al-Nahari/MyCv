import Image from 'next/image'
import Qamariya from '@/components/qamariya'
import photo from '@/assets/mohammed.jpg'

// A Yemeni highland window: the qamariya transom above, the portrait as the pane below.
export default function Portrait({ alt }: { alt: string }) {
  return (
    <figure className="portrait">
      <Qamariya className="block w-full" />
      <div className="portrait-pane">
        <Image
          src={photo}
          alt={alt}
          priority
          placeholder="blur"
          sizes="(min-width: 1024px) 176px, 144px"
          className="h-full w-full object-cover"
        />
      </div>
    </figure>
  )
}
