import React, {Component} from 'react'
import {View, Text, Image,StyleSheet, TouchableOpacity, ScrollView} from 'react-native'



export default class Cronometro extends Component{
    state={
        botao1:'VAI!',
        botao2:'ZERAR',
        segundos: 0,
        timer: null,
        ultimoTempo: 0,
        minutos:0
    }

    iniciar = () =>{
        if(this.timer != null){
            clearInterval(this.timer)
            this.timer=null
            this.setState({botao1: "VAI"})
        }else{
            this.setState({botao1: "PAUSAR"})
            this.setState({botao2: "SALVAR E ZERAR"})
        this.timer = setInterval ( 
            () => {
                if(this.state.segundos>59){
                    this.setState({segundos:0});
                    this.setState({minutos:this.state.minutos + 1})
                }
                this.setState({segundos: this.state.segundos + 1})
        
        },1000)
        }
    }

    zerar = () =>{
        if(this.timer != null){
            clearInterval(this.timer)
            this.timer=null
        }
        this.setState({ultimoTempo: this.state.minutos + ":" + this.state.segundos})
        this.setState({segundos:0})
        this.setState({minutos:0})
    }
    render(){
        return(
            <View style={estilo.alinhar}>
                <Text>CRONOMÊTRO</Text>
                <Image 
                style={estilo.imagem}
                source={require('../Imagens/cronometro.jpg')}/>

                <Text style={estilo.contador}>{this.state.minutos} : {this.state.segundos}</Text>
                <View style={{flexDirection:'row'}}>
                <TouchableOpacity style={estilo.botao} onPress={this.iniciar}> 
                    <Text style={{color:'white'}}>{this.state.botao1}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={estilo.botao} onPress={this.zerar}> 
                    <Text style={{color:'white'}}>{this.state.botao2}</Text>
                </TouchableOpacity>
                </View>
                <ScrollView style={{margin:10}}>
                    <Text> Voltas Registradas</Text>
                    <Text>Último tempo registrado: {this.state.ultimoTempo}</Text>
                </ScrollView>
            </View>
        )
    }
}

const estilo = StyleSheet.create({
    alinhar:{
        alignItems:'center',
        justifyContent:'center',
        backgroundColor: 'white',
        flex: 1
    },

    contador:{
        fontSize:45,
        fontWeight: 'bold'
    },

    botao:{
        alignItems: 'center',
        justifyContent:'center',
        backgroundColor: '#808080',
        margin: 10,
        height: 40, flex:1,
        borderRadius: 40
        
    },

    imagem: {
        width: 150,
        height: 150
    }
})