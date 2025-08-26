import propTypes from "prop-types";

function Item({genero, dataLancamento, artista, gravadora}){
    return(
        <>
            <li>{genero}</li>
            <li>{dataLancamento}</li>
            <li>{artista}</li>
            <li>{gravadora}</li>
        </>
    )
}
Item.PropTypes={
    nome_artistico: propTypes.string,
    ouvintes_mensais: propTypes.string,
    mais_famosa: propTypes.string,
    nome_real: propTypes.string,

}

export default Item;
