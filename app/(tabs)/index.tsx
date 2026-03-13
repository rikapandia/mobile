import { Image, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* SECTION FOTO */} 
      <Image 
        source={{ uri: "https://image2url.com/r2/default/images/1773324480206-66d582bc-bad2-4e7c-bcd5-d5387090e5da.jpeg"}} 
        
         //  bisa juga menggunakan local image
        //  image: source={require('../assets/images/gambar22.png')}

        style={styles.profilePic} 
      />

      {/* SECTION IDENTITAS */}
      {/* SECTION IDENTITAS */}
      <Text style={styles.name}>Rika D.M Sembiring</Text>
      <Text style={styles.nim}>NIM: 243302621282</Text>
      <Text style={styles.jurusan}>Sistem Informasi</Text>

      {/* SECTION BIO */}
      <View style={styles.bioCard}>
        <Text style={styles.bioText}>
          "aku mungkin berjalan perlahan, namun keyakinanku selalu tahu arah pulang menuju mimpi"
        </Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8AFC2',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  profilePic: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 4,
    borderColor: '#FFE9EE',
    marginBottom: 18,
  },

  name: {
  fontSize: 28,
  fontWeight: '500',
  color: '#7A2E4F',
  letterSpacing: 3,
  marginBottom: 6,
  },

  nim: {
    fontSize: 14,
    color: '#FFF3C7',
    letterSpacing: 3,
    marginBottom: 25,
  },

  jurusan: {
  fontSize: 14,
  color: '#7A2E4F',
  letterSpacing: 2,
  marginBottom: 20,
},

 bioCard: {
  backgroundColor: '#FFE4EA',
  paddingVertical: 20,
  paddingHorizontal: 25,
  borderRadius: 40,
  width: '90%',
  borderWidth: 1,
  borderColor: '#F7B8C8',


    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },

  bioText: {
    color: '#7A2E4F',
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 24,
    fontSize: 14,
  },
});