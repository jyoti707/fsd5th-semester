import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 <>
    <App />
    <Header/>
    </>
 
);


//component composition-component ke ander component daale jate hai
//react element-js return jsx , react ka object hota hai, three parameter hota hai -kya lena hai attribute, 
//react component-js function hota jo jsx ko return krta hai