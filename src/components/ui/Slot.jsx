import { cloneElement, isValidElement } from 'react'

export const Slot = ({ children, className, ...props }) => {
  if (!isValidElement(children)) return null

  return cloneElement(children, {
    ...props,
    className: [children.props.className, className].filter(Boolean).join(' '),
  })
}
