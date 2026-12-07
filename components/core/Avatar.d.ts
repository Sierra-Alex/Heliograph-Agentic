/** 32px round headshot with a 1px white ring, or a "+N" overflow chip. */
export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Image URL. Cropped to a circle with object-fit: cover. @default "assets/avatars/headshot-1.jpg" */
  src?: string;
  /** Alt text. Leave empty when a name is shown next to the avatar. @default "" */
  alt?: string;
  /** Renders the overflow chip instead of an image. A number shows "+N"; a string is shown as-is. */
  count?: number | string;
}
export function Avatar(props: AvatarProps): JSX.Element;
