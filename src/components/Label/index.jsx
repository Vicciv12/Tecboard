import "./label-lab.css"

export function Label({ children, htmlFor}) {
  return (
    <label className="label-lab" htmlFor={htmlFor}>
      {children}
    </label>
  )

}