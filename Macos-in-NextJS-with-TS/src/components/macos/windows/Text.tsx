import React, { useEffect, useState } from 'react'
import { WindowControls } from '#components'
import WindowWrapper from '#hoc/WindowWrapper'
import useWindowStore from '#store/window'

const Text = () => {
  const data = useWindowStore(state => state.windows.txtfile?.data);
  const isOpen = useWindowStore(state => !!state.windows.txtfile?.isOpen);
  const [imageExpanded, setImageExpanded] = useState(false)
  useEffect(() => {
    if (!isOpen) setImageExpanded(false)
  }, [isOpen])
  // Hooks must be declared unconditionally at the top level

  if (!data) return null

  const { name, image, subtitle, description } = data
  const isAboutMe = name === 'AboutMe.txt'

  return (
    <div className="flex flex-col h-full bg-white text-gray-900">
      {/* Header: three-column grid keeps title perfectly centered regardless of controls width */}
      <div id='window-header' className="window-drag-handle flex items-center justify-between px-4 border-b border-gray-200 relative z-40 pointer-events-auto [.mobile-view_&]:pt-12 [.mobile-view_&]:pb-3 [.mobile-view_&]:bg-white/95 [.mobile-view_&]:backdrop-blur-xl">
        <WindowControls target='txtfile' />
        <h2 className="text-center font-bold text-gray-900 truncate px-2 text-base">
          {name}
        </h2>
        <div className="w-16 hidden [.mobile-view_&]:block" />
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-6 bg-white">
        {image ? (
  <div className="w-full">
    <button
      type="button"
      disabled={!isAboutMe}
      aria-label={imageExpanded ? 'Shrink portrait' : 'Enlarge portrait'}
      aria-expanded={isAboutMe && imageExpanded}
      onClick={() => isAboutMe && setImageExpanded((expanded) => !expanded)}
      className="block w-fit max-w-full mx-auto p-0 border-0 bg-transparent cursor-zoom-in disabled:cursor-default"
    >
      <img
        src={image}
        alt={name}
        loading='lazy'
        className={imageExpanded && isAboutMe
          ? "block w-auto max-w-[180px] max-h-[270px] h-auto object-contain rounded-xl mx-auto"
          : "block w-auto max-w-[130px] max-h-[195px] h-auto object-contain rounded-xl mx-auto"
        }
      />
    </button>
  </div>
) : null}

        {subtitle ? <h3 className="text-lg font-semibold">{subtitle}</h3> : null}

        {Array.isArray(description) && description.length > 0 ? (
          <div className="space-y-3 leading-relaxed text-base text-gray-800">
            {description.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}

const TextWindow = WindowWrapper(Text, 'txtfile')

export default TextWindow
