/**
 * A place on the page where the traveling 3D shape should sit.
 * The Companion canvas finds these by the data-slot attribute and moves the shape
 * to whichever slot is nearest the middle of the screen.
 *
 * It also holds a soft CSS sphere, shown only when the 3D canvas is not running
 * (reduced motion, no WebGL, or while the 3D chunk loads).
 */
interface SlotProps {
  name: string
  /** Colour the shape takes on here */
  color?: string
  /** The shape stays invisible here (used for the hero, which has its own scene) */
  hidden?: boolean
  className?: string
}

export function Slot({ name, color, hidden, className = '' }: SlotProps) {
  return (
    <div
      aria-hidden="true"
      data-slot={name}
      data-slot-color={color}
      data-slot-hidden={hidden ? '' : undefined}
      className={`pointer-events-none ${className}`}
    >
      {!hidden && (
        <div className="slot-fallback h-full w-full rounded-full bg-[radial-gradient(circle_at_35%_30%,#bfdbfe,#3b82f6_45%,#1e3a8a)] shadow-[0_30px_60px_-25px_rgb(37_99_235/0.6)]" />
      )}
    </div>
  )
}
