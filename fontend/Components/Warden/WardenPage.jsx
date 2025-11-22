import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';

const WardenPage = ({ navigation }) => {
    const [menuVisible, setMenuVisible] = useState(false);

    const students = [
        {
            name: 'Mukul',
            phoneNo: '9116789845',
            parentPhoneNo: '9116789845',
            roomNo: '4312',
            destination: 'Death',
        },
        {
            name: 'Anaya Sharma',
            phoneNo: '9876543210',
            parentPhoneNo: '9123456789',
            roomNo: '4210',
            destination: 'Delhi',
        },
        {
            name: 'Mohit Verma',
            phoneNo: '9898989898',
            parentPhoneNo: '9000000000',
            roomNo: '4102',
            destination: 'Mumbai',
        },
    ];

    const handleNavigate = (screen) => {
        setMenuVisible(false);
        navigation.navigate(screen);
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style="light" backgroundColor="#000" />

            <View style={styles.backgroundLayer} />

            <View style={styles.menuBar}>
                <Text style={[styles.menuTitle, { fontSize: 24 }]}>Warden</Text>
                <TouchableOpacity onPress={() => setMenuVisible(true)}>
                    <MaterialIcons name="more-vert" size={28} color="#fff" />
                </TouchableOpacity>
            </View>

            {/* Dropdown Menu */}
            <Modal
                transparent={true}
                visible={menuVisible}
                animationType="fade"
                onRequestClose={() => setMenuVisible(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPressOut={() => setMenuVisible(false)}
                >
                    <View style={styles.dropdownMenu}>
                        <TouchableOpacity
                            style={styles.dropdownItem}
                            onPress={() => handleNavigate('History')}
                        >
                            <Text style={styles.dropdownText}>History</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.dropdownItem}
                            onPress={() => handleNavigate('LiveStudent')}
                        >
                            <Text style={styles.dropdownText}>Live Students</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>


            {/* Student Cards */}
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {students.map((student, index) => (
                    <View key={index} style={styles.card}>
                        <Text style={styles.cardTitle}>Student's Information</Text>
                        <View style={styles.divider} />

                        <View style={styles.infoRow}>
                            <Text style={styles.label}>Name:</Text>
                            <Text style={styles.value}>{student.name}</Text>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.label}>Phone:</Text>
                            <Text style={styles.value}>{student.phoneNo}</Text>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.label}>Parent's Phone:</Text>
                            <Text style={styles.value}>{student.parentPhoneNo}</Text>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.label}>Room No:</Text>
                            <Text style={styles.value}>{student.roomNo}</Text>
                        </View>

                        <View style={styles.infoRow}>
                            <Text style={styles.label}>Destination:</Text>
                            <Text style={styles.value}>{student.destination}</Text>
                        </View>

                        <View style={styles.buttonRow}>
                            <TouchableOpacity style={[styles.actionButton, styles.denyButton]}>
                                <Text style={styles.buttonText}>Deny</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.actionButton, styles.acceptButton]}>
                                <Text style={styles.buttonText}>Accept</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#171717',
    },
    backgroundLayer: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: '#404040',
        transform: [{ rotate: '45deg' }],
    },
    menuBar: {
        width: '100%',
        paddingVertical: 14,
        paddingHorizontal: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    menuTitle: {
        color: '#facc15',
        fontWeight: 'bold',
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'flex-end',
        paddingTop: 80,
        paddingRight: 10,
    },
    dropdownMenu: {
        backgroundColor: '#222',
        borderRadius: 6,
        paddingVertical: 6,
        width: 160,
        elevation: 10,
    },
    dropdownItem: {
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    dropdownText: {
        color: '#fff',
        fontSize: 16,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        padding: 16,
    },
    card: {
        width: '100%',
        maxWidth: 380,
        backgroundColor: '#000',
        borderRadius: 10,
        padding: 16,
        shadowColor: '#000',
        shadowOpacity: 0.4,
        shadowRadius: 4,
        elevation: 5,
        marginBottom: 20,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#facc15',
        marginBottom: 6,
    },
    divider: {
        height: 1,
        backgroundColor: '#333',
        marginBottom: 12,
    },
    infoRow: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    label: {
        color: '#9ca3af',
        fontWeight: 'bold',
        width: 120,
        fontSize: 14,
    },
    value: {
        color: '#fff',
        fontSize: 14,
        flexShrink: 1,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12,
    },
    actionButton: {
        flex: 1,
        paddingVertical: 10,
        marginHorizontal: 6,
        borderRadius: 8,
        alignItems: 'center',
    },
    denyButton: {
        backgroundColor: '#ef4444',
    },
    acceptButton: {
        backgroundColor: '#22c55e',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
});

export default WardenPage;