import {useEffect} from 'react';
import {useNavigate} from 'react-router-dom';

import {useCarritoStore} from '../store/carritoStore.js';
import logo from '../assets/logo.svg';

function Header() {
    const navigate = useNavigate();

    //calculamos el total de unidades en el carrito
    const totalUnidades = useCarritoStore((state) => state.productos.reduce((acumulado, p) => acumulado + p.cantidad, 0));

     useEffect(()=>{
        document.title =
         totalUnidades > 0 ? `(${totalUnidades}) Merca Sena` : 'Merca Sena';
     }, [totalUnidades]);   
     
     return (
    <header className="header">
        <div className = "header__marca">
            <img src={logo} alt="logo Merca Sena" className="header__logo" />
            <div>

            <h1 className = "header__titulo">Merca Sena</h1>
            <p className = "header__lema"> tu tienda online con los mejores productos</p>
            </div>
        </div>

        <button 
        type="button" 
        className="header__carrito"
        onClick={() => navigate('/compras')}
        aria-label={`ver carrito, ${totalUnidades} productos`}
       >

        {totalUnidades > 0 &&(<span className="header__burbuja">{totalUnidades}</span>)}
        </button> 
    </header>
  );
};

export default Header;