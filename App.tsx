import { Alert, Image, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Picker } from '@react-native-picker/picker';
import BouncyCheckbox from "react-native-bouncy-checkbox";
import Ionicons from '@expo/vector-icons/Ionicons';
import { MaterialIcons } from '@expo/vector-icons';

export default function App() {

  function mostarAlerta() {
    Alert.alert(
        "Ventana de alerta",
        "FAB pulsado",
        [
            {text:"Aceptar", onPress:() => console.log("Aceptado")},
            {text:"Cancelar", onPress:() => console.log("Cancelado")}
        ]
    )

}

  return (
    <SafeAreaView style={{flex:1}}>
        <ScrollView>
            <Image source={require("./assets/register_now.png")} style={styles.fotoRegistro} resizeMode='contain'/>
            <View style={styles.contenedorSecundario}>
                <View style={styles.contenedorFormulario}>
                    <TextInput placeholder='Introduce tu nombre' maxLength={100} style={styles.cuadroTexto}/>
                    <TextInput placeholder='Apellidos' maxLength={100} style={styles.cuadroTexto}/>
                    <TextInput placeholder='Teléfono' keyboardType='numeric' maxLength={9} style={styles.cuadroTexto}/>
                    <TextInput placeholder='Correo electrónico' maxLength={100} keyboardType='email-address' style={styles.cuadroTexto}/>
                    <TextInput placeholder='Contraseña' maxLength={12} secureTextEntry={true} style={styles.cuadroTexto}/>
                    <TextInput placeholder='Observaciones' maxLength={100} multiline={true} numberOfLines={5}  style={[styles.cuadroTexto, {height: 100 }]} />
                    <View style={styles.contenedorPicker}>
                        <Picker style={styles.colorGris}>
                            <Picker.Item label='--Nivel de estudios--' value={"ne"}/>
                            <Picker.Item label='Secundaria' value={"eso"}/>
                            <Picker.Item label='Bachillerato' value={"bh"}/>
                            <Picker.Item label='Ciclo de FP' value={"fp"}/>
                            <Picker.Item label='Universidad' value={"uni"}/>
                            <Picker.Item label='Sin estudios' value={"nada"}/>
                        </Picker>
                    </View>
                    <Text style={styles.colorGris}>Pulsando el siguiente botón, el usuario se hace responsable de hacer un uso correcto del portal,
                         sin subir contenidos que supongan un incumplimiento de las leyes de protección de datos ni de la propiedad intelectual.
                    </Text>
                    <BouncyCheckbox size={16} fillColor='red' unFillColor='white' text='He leído y acepto los términos' textStyle={{textDecorationLine:'none'}}/>
                    <Pressable style={
                        ({pressed}) => {
                            if(pressed){
                                return styles.estiloBotonPulsado
                            }else{
                                return styles.estiloBoton
                                }
                        }  
                        } onPress={() => console.log("Botón pulsado")}>
                        <Text style={styles.textoBoton}>Registrar</Text>
                       
                    </Pressable>
                    <Text style={styles.colorGris}>
                        Al pulsar el botón sus datos personales serán proporcionados a nuestro proveedor de publicidad, que insertará 
                        anuncios de suinterés durante el uso de la aplicación. Para dejar de ver anuncios, deberá adquirir la versión 
                        de pago de la app en la {Platform.OS === 'android' ? 'Play Store' : 'Apple Store'}
                    </Text>
                </View>
            </View>
        </ScrollView>  
        <Pressable style={({pressed}) => pressed? [styles.fab,{backgroundColor : "#cc7000"}] : [styles.fab,{backgroundColor : "orange"}]} onPress={mostarAlerta}>
            <MaterialIcons style={styles.textoFab} name='share'/>
        </Pressable>               
        
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    fotoRegistro : {
        width: '100%',
        height:200
    },
    contenedorSecundario : {
        backgroundColor : '#f5f3f3ff',
        width: '100%',
        padding: 12,
    },
    contenedorFormulario : {
        backgroundColor : "white",
        gap: 12,
        padding: 20
    },
    cuadroTexto : {
        paddingVertical:10,
        paddingHorizontal:20,
        borderColor:'#e7e5e5ff',
        borderWidth:1,
        borderRadius:8
    },
    contenedorPicker : {
        borderColor: "#e7e5e5ff",
        borderWidth: 1,
        borderRadius: 8
    },
    colorGris : {
        color:"#8c8c8c"
    },
    estiloBoton : {
        marginTop:24,
        paddingVertical:16,
        width:150,
        backgroundColor:'#e45151ff',
        borderRadius:25
    },
    textoBoton : {
        color : "white",
        textAlign:"center",
        fontWeight:"bold"
    },
    estiloBotonPulsado : {
        marginTop:24,
        paddingVertical:16,
        width:150,
        backgroundColor:'#c13b3b',
        borderRadius:25
    },
    fab : {
        position:"absolute",
        bottom:40,
        right:30,
        borderRadius:"50%",
        width:56,
        height:56
    },
    textoFab : {
        color:"white",
        fontSize:24,
        margin:"auto"
    }
}
)