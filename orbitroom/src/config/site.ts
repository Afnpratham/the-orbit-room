/**
 * Central place for all contact / social details and cross-site links.
 * Update a value here and it propagates everywhere across the site.
 */

export const INSTAGRAM_URL = 'https://www.instagram.com/theorbitroom1/'

/** Public-facing LinkedIn company page (NOT the admin dashboard). */
export const LINKEDIN_URL = 'https://www.linkedin.com/company/133284067/'

export const EMAIL = 'theorbitroom1@gmail.com'
export const EMAIL_HREF = `mailto:${EMAIL}`

/** Display number and the tel: link used by phone buttons. */
export const PHONE_DISPLAY = '+91 73399 28960'
export const PHONE_HREF = 'tel:+917339928960'

/** WhatsApp with a pre-filled message so the chat opens ready to send. */
export const WHATSAPP_MESSAGE = 'Hi The Orbit Room, I want to discuss a project.'
export const WHATSAPP_URL = `https://wa.me/917339928960?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

/**
 * Project Room — the dedicated portfolio / work-showcase site.
 *
 * The Vercel deployment currently has Deployment Protection enabled, so this
 * canonical project URL returns a login wall until protection is turned off in
 * the Vercel dashboard (Project → Settings → Deployment Protection). Once it is
 * public, this value is correct as-is. If a custom domain is added later, just
 * paste it here and every "View Work" link updates automatically.
 */
export const PROJECT_ROOM_URL = 'https://projectroom-afn-pratham-99.vercel.app'

/** Helper to build a link to a specific Project Room case-study page. */
export const projectRoomUrl = (path = '') =>
  `${PROJECT_ROOM_URL}${path.startsWith('/') ? path : path ? `/${path}` : ''}`

/**
 * Service Room — the standalone Services experience (its own deployment with its
 * own black-hole background, constellation, and cursor effects). Every "Services"
 * link on this site points here. Swap this for a custom domain if one is added.
 */
export const SERVICE_ROOM_URL = 'https://servicesroom.vercel.app'
