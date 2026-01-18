import useKiosk from "../hooks/useKiosk";

const Category = ({category}) => {
    const {handleClickCategories, categoriesnow} = useKiosk();

    const {nombre, icono, id} = category;

    const resaltCategory = () => categoriesnow.id === id ? 'bg-amber-400' : 'bg-white'; 
    return (
        <div className={`${resaltCategory()}
        flex items-center w-full gap-4 p-3 border cursor-pointer hover:bg-amber-400`}>
            <img src={`img/icono_${icono}.svg`} alt="Image del icono" className="w-16" />
            <button 
                type="button" 
                onClick={() => handleClickCategories(id)} 
                className="text-lg font-bold truncate"
                >{nombre}
            </button>
        </div>
    )
}

export default Category
