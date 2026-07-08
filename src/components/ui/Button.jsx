function Button({ children, href = "#", variant = "primary" }) {
  const className = `btn btn-${variant}`;

  return (
    <a className={className} href={href}>
      {children}
    </a>
  );
}

export default Button;
