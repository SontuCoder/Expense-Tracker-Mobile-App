import { View, Text } from 'react-native';
import { useAppTheme } from '../context/useAppTheme';
import { stylesHome } from '../assets/styles/home.style.js';
// import { styles } from '../assets/styles/home.style';
// import { COLORS } from '../constants/colors';

function BalanceCart({ summery }) {
    const {COLORS} = useAppTheme();
    const styles = stylesHome(COLORS);
    
    return (
        <View style={styles.balanceCard}>
            <Text style={styles.balanceTitle}>Total Balance</Text>
            <Text style={styles.balanceAmount}>₹ {parseFloat(summery.balance).toFixed(2)}</Text>
            <View style={styles.balanceStats}>
                <View style={styles.balanceStatItem}>
                    <Text style={styles.balanceStatLabel}>Income</Text>
                    <Text style={[styles.balanceStatAmount, { color: COLORS.income }]}>
                        {parseFloat(summery.income).toFixed(2)}
                    </Text>
                </View>
                <View style={[styles.balanceStatItem, styles.statDivider]} />
                <View style={styles.balanceStatItem}>
                    <Text style={styles.balanceStatLabel}>Expenses</Text>
                    <Text style={[styles.balanceStatAmount, { color: COLORS.expense }]}>
                        {Math.abs(parseFloat(summery.expense)).toFixed(2)}
                    </Text>
                </View>
            </View>
        </View>
    )
}

export default BalanceCart
