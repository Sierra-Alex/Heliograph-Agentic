export type AvatarGroupPerson = string | { src: string; alt?: string };
/** Overlapping 32px avatars in a frosted glass pill, with an optional headline. */
export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Image URLs or {src, alt} objects, in stacking order (later ones sit on top). @default five sample headshots */
  people?: AvatarGroupPerson[];
  /** Most circles to show. Past this, the last circle becomes a "+N" chip. @default 5 */
  max?: number;
  /** B4 text after the stack. Widens the right padding to 16px. */
  headline?: React.ReactNode;
}
export function AvatarGroup(props: AvatarGroupProps): JSX.Element;
