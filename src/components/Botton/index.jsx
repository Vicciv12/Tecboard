import './botao.css'

export function Botao({ children, ...props }) {
    return(
        <button className='botao' {...props}>
            {children}
        </button>
    )
}