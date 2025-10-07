import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  SafeAreaView
} from 'react-native';
import axios from 'axios';
import Popup from './popup';

const RANDOM_BG = 'https://picsum.photos/800/1600';

export default function Login({ onLoginSuccess, onIrRegistro }) {
  const [email, setCorreo] = useState('');
  const [clave, setClave] = useState('');
  const [visible, setVisible] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const mostrar = (msg) => {
    setMensaje(msg);
    setVisible(true);
  };

  const handleLogin = async () => {
  
      const res = await axios.post('http://localhost:4000/api/usuarios/login', { email, clave });
      if (res.data.token) {
        onLoginSuccess(res.data.token);
      } else {
        mostrar('Credenciales incorrectas');
      }
  
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground source={{ uri: RANDOM_BG }} style={styles.fondo}>
        <View style={styles.overlay}>
          <Text style={styles.titulo}>  Iniciar Sesión  </Text>

          <TextInput
            style={styles.input}
            placeholder="Correo electrónico"
            value={email}
            onChangeText={setCorreo}
            placeholderTextColor="rgba(255,255,255,0.7)"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            value={clave}
            onChangeText={setClave}
            placeholderTextColor="rgba(255,255,255,0.7)"
            secureTextEntry
          />

          <TouchableOpacity style={styles.botonPrimario} onPress={handleLogin}>
            <Text style={styles.textoBoton}>Ingresar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botonSecundario} onPress={onIrRegistro}>
            <Text style={styles.textoBoton}>Registrarse</Text>
          </TouchableOpacity>
        </View>

        <Popup visible={visible} msg={mensaje} onClose={() => setVisible(false)} />
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fondo: { flex: 1, justifyContent: 'center' },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  titulo: {
    fontSize: 32,
    textAlign: 'center',
    marginBottom: 30,
    color: '#fff',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    marginBottom: 15,
    padding: 12,
    borderRadius: 10,
    color: '#fff',
    fontSize: 16,
  },
  botonPrimario: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 5,
  },
  botonSecundario: {
    backgroundColor: '#6c757d',
    padding: 15,
    borderRadius: 10,
    marginTop: 12,
  },
  textoBoton: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },
});
