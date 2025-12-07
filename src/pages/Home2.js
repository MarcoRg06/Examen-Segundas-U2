
import { StyleSheet, ScrollView, Image, Text, View , TouchableOpacity} from 'react-native';
import { Appbar, Button, Card, PaperProvider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function Home() {
    return (
        <View style={styles.container}>
            <Appbar.Header>
                <Appbar.BackAction onPress={() => { }} />
                <Appbar.Content title="Title" />
                <Appbar.Action icon="calendar" onPress={() => { }} />
                <Appbar.Action icon="magnify" onPress={() => { }} />
            </Appbar.Header>
           
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#9d3e3eff',
        alignItems: 'center',
    },
});



