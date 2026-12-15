import { ExternalLink } from './ExternalLink'
import { fritzPortrait } from './fritzPortrait'

/** Fritz's 1940 photograph and signature, with its caption and credit: on the cover and the Fred card. */
export function FritzPortrait({ className }: { className: string }) {
  const { src, alt, caption, creator, source, license, licenseUrl } = fritzPortrait
  return (
    <figure className={className}>
      <img src={src} alt={alt} width={878} height={874} decoding="async" />
      <figcaption>
        {caption}
        <small>{creator} · <ExternalLink href={source}>Source</ExternalLink> · <ExternalLink href={licenseUrl}>{license}</ExternalLink></small>
      </figcaption>
    </figure>
  )
}
