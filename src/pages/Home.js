
import { StyleSheet, ScrollView, Image, Text, View , TouchableOpacity} from 'react-native';
import { Appbar, Button, Card, PaperProvider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function Home() {
    return (
        <View >
            <Appbar.Header>
                <Appbar.BackAction onPress={() => { }} />
                <Appbar.Content title="Title" />
                <Appbar.Action icon="calendar" onPress={() => { }} />
                <Appbar.Action icon="magnify" onPress={() => { }} />
            </Appbar.Header>
            <ScrollView >
                
                <SafeAreaView style={styles.container}  >
                    <View >
                    <Button style={{alignItems:"baseline"}} icon="camera" mode="contained" onPress={() => console.log('Pressed')}>Press me </Button>
                    </View>
                   <TouchableOpacity>
                    <Image
                        source={require("../imagen/loro.png")}
                        style={{ width: 100, height: 150, marginLeft: 15 }}
                    />
                    </TouchableOpacity>

                </SafeAreaView>
                <Text style={{ textAlign: "center", padding: 12 }}>Marco Uriel Rosas Garcia</Text>
                <View style={styles.contenedorCard}>
                    <Card style={styles.card1}>
                        <Text>Inge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tiasInge paseme no sea malo, y le presento a una de mis tias</Text>
                    </Card>
                    <Card style={styles.card2}>
                        <Text>Inge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias</Text>
                    </Card>
                    
                </View>
                <View style={styles.contenedorCard}>
                <Card style={styles.card1}>
                        <Text>
                            nge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias
                        </Text>
                    </Card>
                    <Card style={styles.card2}>
                        <Text>
                            nge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias
                        </Text>
                    </Card>
                    </View>
                    <View style={styles.contenedorCard}>
                    <Card style={styles.card1}>
                        <Text>
                            nge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias
                        </Text>
                    </Card>
                    <Card style={styles.card2}>
                        <Text>
                            nge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias
                        </Text>
                    </Card>
                    </View>
                     <View style={styles.contenedorCard}>
                    <Card style={styles.card1}>
                        <Text>
                            nge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias
                        </Text>
                    </Card>
                    <Card style={styles.card2}>
                        <Text>
                            nge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias Inge paseme no sea malo, y le presento a una de mis tias
                        </Text>
                    </Card>
                    </View>
                    

            </ScrollView>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#9d3e3eff',
        alignItems: 'center',
    },
    card1: {
        backgroundColor: 'pink',
        width: 180,
        height: 250,
    },
    card2: {
        backgroundColor: 'pink',
        width: 180,
        height: 250,
    },
    contenedorCard: {
        marginTop:10,
        flexDirection: "row",
        justifyContent: "space-around"
    }
});



