import React, { useContext, useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, ImageBackground } from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const TESTIMONIALS = [
    {
        text: "The security team was incredibly professional. I felt completely safe at my event.",
        author: "Sarah J., Event Organizer"
    },
    {
        text: "Highly recommended! The bouncers handled the crowd with such grace and authority.",
        author: "Mike T., Club Owner"
    },
    {
        text: "Top-notch personal protection. Discrete and effective.",
        author: "Corporate Client"
    },
    {
        text: "Best agency I've worked with. Punctual and well-trained staff.",
        author: "Wedding Planner"
    }
];

const SECURITY_THOUGHTS = [
    "Security is not a product, but a process.",
    "The best security is prevention.",
    "Alertness is the price of safety.",
    "Safety doesn't happen by accident.",
    "Trust, but verify.",
    "Your calm presence is your greatest weapon.",
    "Professionalism acts as a deterrent.",
    "Observation is the foundation of protection."
];

export default function BouncerHomeScreen() {
    const { user } = useContext(AuthContext);
    const [testimonial, setTestimonial] = useState(TESTIMONIALS[0]);
    const [thought, setThought] = useState(SECURITY_THOUGHTS[0]);

    useEffect(() => {
        // Randomize on component mount
        setTestimonial(TESTIMONIALS[Math.floor(Math.random() * TESTIMONIALS.length)]);
        setThought(SECURITY_THOUGHTS[Math.floor(Math.random() * SECURITY_THOUGHTS.length)]);
    }, []);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#0F0F0F" />

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Welcome back,</Text>
                    <Text style={styles.userName}>{user?.name || 'Officer'}</Text>
                </View>
                <View style={styles.badgeContainer}>
                    <MaterialCommunityIcons name="shield-account" size={24} color="#000" />
                    <Text style={styles.badgeText}>{user?.role || 'BOUNCER'}</Text>
                </View>
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>

                {/* Status Card */}
                <View style={styles.statusCard}>
                    <View style={styles.statusHeader}>
                        <Text style={styles.statusTitle}>Current Status</Text>
                        <View style={styles.activeDot} />
                    </View>
                    <Text style={styles.statusText}>Available for Deployment</Text>
                    <Text style={styles.statusSubtext}>Your profile is visible to clients in your area.</Text>
                </View>

                {/* Random Testimonial */}
                <View style={[styles.card, styles.testimonialCard]}>
                    <View style={styles.cardHeader}>
                        <MaterialCommunityIcons name="format-quote-open" size={30} color="#FFD700" />
                        <Text style={styles.cardTitle}>Client Testimonial</Text>
                    </View>
                    <Text style={styles.testimonialText}>"{testimonial.text}"</Text>
                    <Text style={styles.testimonialAuthor}>- {testimonial.author}</Text>
                </View>

                {/* Random Security Fact/Thought */}
                <View style={[styles.card, styles.thoughtCard]}>
                    <View style={styles.cardHeader}>
                        <MaterialCommunityIcons name="lightbulb-on-outline" size={24} color="#FFD700" />
                        <Text style={styles.cardTitle}>Security Insight</Text>
                    </View>
                    <Text style={styles.thoughtText}>{thought}</Text>
                    <View style={styles.divider} />
                    <Text style={styles.thoughtFooter}>Stay sharp, stay safe.</Text>
                </View>

                {/* Quick Stats Grid */}
                <View style={styles.statsGrid}>
                    <View style={styles.statBox}>
                        <Text style={styles.statNumber}>4.9</Text>
                        <Text style={styles.statLabel}>Rating</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={styles.statNumber}>12</Text>
                        <Text style={styles.statLabel}>Jobs Done</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={styles.statNumber}>100%</Text>
                        <Text style={styles.statLabel}>Attendance</Text>
                    </View>
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F0F0F',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
        backgroundColor: '#1E1E1E',
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    greeting: {
        fontSize: 14,
        color: '#888',
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    badgeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFD700',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    badgeText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 12,
        marginLeft: 5,
    },
    scrollView: {
        flex: 1,
    },
    content: {
        padding: 20,
    },
    statusCard: {
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        borderWidth: 1,
        borderColor: '#4CAF50',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
    },
    statusHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    statusTitle: {
        color: '#4CAF50',
        fontWeight: 'bold',
        fontSize: 14,
        textTransform: 'uppercase',
    },
    activeDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#4CAF50',
    },
    statusText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    statusSubtext: {
        color: '#aaa',
        fontSize: 12,
    },
    card: {
        backgroundColor: '#1E1E1E',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#333',
    },
    testimonialCard: {
        // Special styling if needed
    },
    thoughtCard: {
        // Special styling if needed
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    cardTitle: {
        color: '#FFD700',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    testimonialText: {
        color: '#fff',
        fontSize: 16,
        fontStyle: 'italic',
        lineHeight: 24,
        marginBottom: 15,
    },
    testimonialAuthor: {
        color: '#888',
        fontSize: 14,
        textAlign: 'right',
        fontWeight: '600',
    },
    thoughtText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '500',
        textAlign: 'center',
        lineHeight: 28,
        marginVertical: 10,
    },
    divider: {
        height: 1,
        backgroundColor: '#333',
        marginVertical: 15,
    },
    thoughtFooter: {
        color: '#666',
        fontSize: 12,
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    statBox: {
        flex: 1,
        backgroundColor: '#1E1E1E',
        borderRadius: 12,
        padding: 15,
        marginHorizontal: 5,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#333',
    },
    statNumber: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    statLabel: {
        color: '#888',
        fontSize: 12,
    },
});
