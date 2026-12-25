import "./common.css";

// variant: primary | outline | danger     size: "sm" or nothing
export default function Button({ variant = "primary", size = "", children, ...rest }) {
  return <button className={`btn ${variant} ${size}`} {...rest}>{children}</button>;
}
