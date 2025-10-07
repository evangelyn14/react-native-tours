import React, { Component } from 'react';
import Login from './login';
import Registro from './registro';
import Tour from './tour';

// Componente principal que gestiona qué pantalla mostrar según el estado
export default class Menu extends Component {
    state = {
        muestraLogin: true,      // Muestra la pantalla de Login inicialmente
        muestraregistro: false,  // Pantalla de Registro de usuarios
        muestratour: false,  // Pantalla del tour de camisetas
        token: ""                // Guarda el token de autenticación tras login
    };

    // Navegar a pantalla de registro
    navegararegistro = () => {
        this.setState({
            muestraLogin: false,
            muestraregistro: true,
            muestratour: false
        });
    };

    // Navegar de registro a login
    navegararlogin = () => {
        this.setState({
            muestraLogin: true,
            muestraregistro: false,
            muestratour: false
        });
    };

    // Navegar a tour después de login exitoso
    navegaratour = () => {
        this.setState({
            muestraLogin: false,
            muestraregistro: false,
            muestratour: true
        });
    };

    // Salir (cierra sesión) y volver a login
    salir = () => {
        this.setState({
            token: "",
            muestraLogin: true,
            muestraregistro: false,
            muestratour: false
        });
    };

    render() {
        // Según las banderas de estado, renderizamos el componente correspondiente
        if (this.state.muestraLogin) {
            return (
                <Login
                    onLoginSuccess={(token) => {
                        // Cuando login tiene éxito, guardamos el token y vamos al tour
                        this.setState({ token });
                        this.navegaratour();
                    }}
                    onIrRegistro={this.navegararegistro}
                />
            );
        }
        if (this.state.muestraregistro) {
            return (
                <Registro
                    muestralogin={this.navegararlogin}
                />
            );
        }
        if (this.state.muestratour) {
            return (
                <Tour
                    token={this.state.token}
                    onSalir={this.salir}
                />
            );
        }
        return null;
    }
}
