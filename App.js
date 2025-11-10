import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    //Exercise #1
  /*
    <View style={styles.container}>
      <Text style={{ fontSize: 24 }}>RP Values</Text>
      <Text style={{ color: 'green' }}>Excellence</Text>
      <Text style={{ backgroundColor: 'yellow' }}>Customer-Centric</Text>
      <Text style={{ fontStyle: 'italic' }}>Integrity</Text>
      <Text style={{ textAlign: 'center', width: '100%' }}>Teamwork</Text>
      <Text style={{ backgroundColor: 'black', color: 'white' }}>Enterprising</Text>
      <StatusBar style="auto" />
    </View>
  );
};

*/

    //Exercise #2
/*
    <View style={styles.container}>
      <Text style={styles.title}>Box Example</Text>
      <View style={styles.greenBox}>
        <Text style={styles.boxText}>Green Box</Text>
      </View>
      <StatusBar style="auto" />
    </View>
  )
}
*/

    //Exercise #3A
  /*
    <View style={styles.parent}>
      <View style={[styles.child, { backgroundColor: 'powderblue' }]}>
        <Text style={styles.childText}>Child One</Text>
      </View>
      <View style={[styles.child, { backgroundColor: 'skyblue' }]}>
        <Text style={styles.childText}>Child Two</Text>
      </View>
      <View style={[styles.child, { backgroundColor: 'steelblue' }]}>
        <Text style={styles.childText}>Child Three</Text>
      </View>
      <StatusBar style="auto" />
    </View>
  )
}
*/
    //Exercise #3B
/*
  
    <View style={styles.parentFlex}>
      <View style={[styles.childFlex, { backgroundColor: 'powderblue' }]}>
        <Text style={styles.childText}>Child One</Text>
      </View>
      <View style={[styles.childFlex, { backgroundColor: 'skyblue' }]}>
        <Text style={styles.childText}>Child Two</Text>
      </View>
      <View style={[styles.childFlex, { backgroundColor: 'steelblue' }]}>
        <Text style={styles.childText}>Child Three</Text>
      </View>
    </View>
  )
}
*/

    //Exercise #3C
/*
    <View style={styles.parentFlex}>
      <View style={[styles.childFlex, { backgroundColor: 'powderblue', maxWidth: 90 }]}>
        <Text style={styles.childText}>Child One</Text>
      </View>
      <View style={[styles.childFlex, { backgroundColor: 'skyblue' }]}>
        <Text style={styles.childText}>Child Two</Text>
      </View>
      <View style={[styles.childFlex, { backgroundColor: 'steelblue', maxHeight: 120 }]}>
        <Text style={styles.childText}>Child Three</Text>
      </View>
    </View>
  )
}
*/

    //Exercise #3D
    /*
    <View style={styles.parentFlex}>
      <View style={[styles.childFlex, { backgroundColor: 'powderblue', flex: 1 }]}>
        <Text style={styles.childText}>Child One</Text>
      </View>
      <View style={[styles.childFlex, { backgroundColor: 'skyblue', flex: 2 }]}>
        <Text style={styles.childText}>Child Two</Text>
      </View>
      <View style={[styles.childFlex, { backgroundColor: 'steelblue', flex: 3 }]}>
        <Text style={styles.childText}>Child Three</Text>
      </View>
    </View>
  )
  }
  */

    //Exercise #3E
  /*
    <View style={[styles.parentFlex, { justifyContent: 'space-evenly' }]}>
      <View style={[styles.childFlex, { backgroundColor: 'powderblue' }]}>
        <Text style={styles.childText}>Child One</Text>
      </View>
      <View style={[styles.childFlex, { backgroundColor: 'skyblue' }]}>
        <Text style={styles.childText}>Child Two</Text>
      </View>
      <View style={[styles.childFlex, { backgroundColor: 'steelblue' }]}>
        <Text style={styles.childText}>Child Three</Text>
      </View>
    </View>
  )
}
  */

    //Exercise #4
  
    <View style={styles.parentCentered}>
      <View style={[styles.childSquare, { backgroundColor: 'powderblue' }]} />
      <View style={[styles.childSquare, { backgroundColor: 'skyblue' }]} />
      <View style={[styles.childSquare, { backgroundColor: 'steelblue' }]} />
      <StatusBar style="auto" />
    </View>
  )
}

const styles = StyleSheet.create({
  // Base container
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Exercise 2 styles
  greenBox: {
    width: 100,
    height: 100,
    marginTop: 30,
    backgroundColor: 'green',
    borderWidth: 1,
    borderColor: 'black',
  },
  boxText: {
    textAlign: 'center',
    color: 'white',
  },
  title: {
    fontWeight: 'bold',
  },

  // Exercise 3 styles
  parent: {
    flexDirection: 'row',
    backgroundColor: '#F5fcff',
    borderColor: '#0099AA',
    borderWidth: 5,
  },
  child: {
    borderWidth: 2,
  },
  childText: {
    textAlign: 'center',
    fontSize: 24,
  },

  // For flex exercises
  parentFlex: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#F5fcff',
    borderColor: '#0099AA',
    borderWidth: 5,
  },
  childFlex: {
    borderWidth: 2,
    textAlign: 'center',
    fontSize: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Exercise 4 styles
  parentCentered: {
    flex: 1,
    backgroundColor: 'whitesmoke',
    marginTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  childSquare: {
    width: 80,
    height: 80,
    margin: 10,
  },
});
