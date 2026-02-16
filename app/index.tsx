import { Stack, Link } from 'expo-router';

import { StyleSheet, View } from 'react-native';

import { Button } from '@/app/components/Button';
import { Container } from '@/app/components/Container';
import { ScreenContent } from '@/app/components/ScreenContent';

export default function Home() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Home' }} />
      <Container>
        <ScreenContent path="app/index.tsx" title="Home"></ScreenContent>
        <Link href={{ pathname: '/details', params: { name: 'Dan' } }} asChild>
          <Button title="Show Details" />
        </Link>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
});
