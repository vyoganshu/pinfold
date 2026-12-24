import type { ComponentProps } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

// Local shadcn/ui button. See shadcn-LICENSE.txt.
const button = cva('pf-btn inline-flex items-center justify-center gap-2 rounded-full', {
  variants: {
    variant: { light: 'pf-light', dark: 'pf-dark', primary: 'pf-primary', outline: 'pf-outline' },
    size: { sm: 'pf-sm', md: 'pf-md' },
  },
  defaultVariants: { variant: 'dark', size: 'md' }
})
export type ButtonProps = ComponentProps<'button'> & VariantProps<typeof button> & { asChild?: boolean }
export function Button({asChild, variant, size, className, ...props}: ButtonProps) {
  const Tag = asChild ? Slot : 'button'
  return <Tag className={button({variant, size, className})} {...props} />
}

export function Mark({size = 27, ...props}: ComponentProps<'svg'> & {size?: number}) {
  return <svg width={size} height={size} viewBox="0 0 22 22" fill="currentColor" aria-hidden {...props}>
    <path d="M2 21V7.5L10 .5h4a7.5 7.5 0 0 1 0 15H9l5-5a2.5 2.5 0 0 0-.5-5H12L7 10v6.5z"/>
    <path opacity=".6" d="M9 9.6 13.5 7v3.5L9 15.5z"/>
  </svg>
}
export type LinkItem = { label: string; href: string }
export type BrandProps = { name: string; href?: string }
export function Brand({name, href = '#top'}: BrandProps) {
  return <a className="pf-brand" href={href}><Mark/>{name}</a>
}
