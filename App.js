import { StyleSheet, Text, View,TouchableOpacity,Alert } from 'react-native';
import MapView,{Marker,Polyline} from 'react-native-maps';
import { useState } from 'react';

//Função para converter graus em radianos
function deg2rad(deg){
  return deg*(Math.PI/180)
}

//Cálculo da distância entre dois pontos 
function getDistanceFromLatLongKm(lat1,lon1,lat2,lon2){
  const R = 6371;
  const dLat = deg2rad(lat2-lat1);
  const dLon = deg2rad(lon2-lon1);
  const a = 
    Math.sin(dLat/2)*Math.sin(dLat/2)+
    Math.cos(deg2rad(lat1))*
   Math.cos(deg2rad(lat2))*
   Math.sin(dLon/2)*
   Math.sin(dLon/2);
   const c = 2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a))
   return R*c
}

export default function App() {
  //Array de marcadores(cada item possui latitude/longitude)
  const[markers,setMarkers]=useState([])

  //Distância calculada quando o usuário tocar no mapa
  const[distance,setDistance]=useState(null)

  //Função chamada quando o usuário toca no mapa
  const handleMapPress = (envent)=>{
    const{latitude,longitude}= envent.nativeEvent.coordinate;

    //Se já temos 2 marcadores, não adicionamos mais
    if(markers.length>=2){
      Alert.alert("Limite de marcadores",
        "Clique em limpar para fazer um novo cálculo.")
      return;
    }

    //Adiconando novo marcador no mapa
    const newMarkers = [...markers,{latitude,longitude}];
    setMarkers(newMarkers)
    
    //Se for o segundo marcador, vamos calcular a distância
    if(newMarkers.length===2){
      const dist = getDistanceFromLatLongKm(
        newMarkers[0].latitude,
        newMarkers[0].longitude,
        newMarkers[1].latitude,
        newMarkers[1].longitude
      )
      setDistance(dist.toFixed(2))
    }
  }

  //Função para limpar os marcadores e a distância
  const handleClear = ()=>{
    setMarkers([])
    setDistance(null)
  }

  return (
    <View style={styles.container}>
      <View style={styles.infoBox}>
        {distance?
            (<Text style={styles.infoText}>Cálculo da distância:{distance} KMs</Text>)
            :
            (<Text style={styles.infoText}>Toque em dois pontos para calcular</Text>)
        }
        <TouchableOpacity
          style={styles.button}
          onPress={handleClear}
        >
          <Text style={styles.buttonText}>Limpar</Text>
        </TouchableOpacity>
      </View>

      <MapView
        onPress={handleMapPress}
        style={{width:400,height:1000}}
        initialRegion={{
          latitude:-23.5505,
          longitude:-46.6333,
          latitudeDelta:0.05,
          longitudeDelta:0.05
        }}
      >
        {/* Renderiza cada marcardor */}
        {
          markers.map((m,index)=>(
            <Marker
              key={index}
              coordinate={m}
              pinColor={index===0?"green":"red"}
              
            />
          ))
        }

        {/* Rederizar uma linha entre os pontos */}
        {
          markers.length===2 &&(
            <Polyline 
              coordinates={markers}
              strokeColor='blue'
              strokeWidth={3}
            />
          )
        }
      </MapView>     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoBox:{
    backgroundColor:"#000",
    position:"absolute",
    top:40,
    left:20,
    right:20,
    borderRadius:10,
    padding:10,
    zIndex:1
  },
  infoText:{
    color:"#fff",
    fontSize:16,
    textAlign:"center",
    marginBottom:8
  },
  button:{
    alignSelf:"center",
    backgroundColor:"#1e90ff",
    paddingHorizontal:20,
    paddingVertical:8,
    borderRadius:8
  },
  buttonText:{
    color:"#ddd",
    fontWeight:"800"
  }
});
