export default function Renderer({
  children,
  ...rest
}) {
  return children(rest);
}