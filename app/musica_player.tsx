import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function MusicaDetalhe() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎵 Tocando agora 🎵</Text>
      
      <View style={styles.card}>
        <Text style={styles.songTitle}>Flashing Lights</Text>
        <Text style={styles.artist}>Kane West - Dwele</Text>
        <Text style={styles.lyrics}>
          Cara por que a vida não pode ser sempre facil assim?
        </Text>
      </View>

      {/* Barra de progresso */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={styles.progress} />
        </View>
        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>0:45</Text>
          <Text style={styles.timeText}>3:20</Text>
        </View>
      </View>
      
      <View style={styles.footer}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>💜 Curtir</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>▶️ Play</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>⏸️ Pausar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e2f',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#2e2e4d',
    borderRadius: 15,
    padding: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 8,
  },
  songTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 5,
  },
  artist: {
    fontSize: 16,
    color: '#aaa',
    marginBottom: 15,
  },
  lyrics: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 22,
  },
  progressContainer: {
    width: '100%',
    marginTop: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#55557f',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progress: {
    width: '25%', 
    height: '100%',
    backgroundColor: '#ff6b81',
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  timeText: {
    color: '#aaa',
    fontSize: 12,
  },
  footer: {
    flexDirection: 'row',
    marginTop: 30,
    justifyContent: 'space-around',
    width: '100%',
  },
  button: {
    backgroundColor: '#ff6b81',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
