function Footer() {

    const anio = new Date().getFullYear();
    
    return (
    <footer className="footer">
        <p>
            {anio} Merca Sena  
        </p>

        <p className="footer__api">

            <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer">
            FakeStoreAPI
            </a> 
            {' '}
           y{' '}

           <a href="https://dummyjson.com/" target="_blank" rel="noreferrer">
            DummyJSON
            </a>
        </p>
      
    </footer>
  );
};

export default Footer;