import { Link } from 'react-router-dom'
import { clinic } from '../data/clinic'

// Text logo, same as the Metro website header
export default function Logo({ light = false, className = '' }) {
  return (
    <Link to="/" className={`group relative inline-block shrink-0 whitespace-nowrap ${className}`} aria-label={`${clinic.name} home`}>
      <span
        className={`font-serif text-xl font-light tracking-[0.12em] md:text-3xl lg:text-xl xl:text-3xl xl:tracking-[0.16em] ${
          light ? 'text-white' : 'text-foreground'
        }`}
      >
        METRO DENTAL
      </span>
      <span
        className={`absolute -bottom-1 left-0 h-px w-0 transition-all duration-500 group-hover:w-full ${
          light ? 'bg-white' : 'bg-foreground'
        }`}
      />
    </Link>
  )
}
