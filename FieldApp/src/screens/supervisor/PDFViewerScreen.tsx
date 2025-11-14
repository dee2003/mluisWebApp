import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import PDF from 'react-native-pdf';
import { RouteProp } from '@react-navigation/native';
import { SupervisorStackParamList } from '../../navigation/AppNavigator';

type PDFViewerRouteProp = RouteProp<SupervisorStackParamList, 'PDFViewer'>;

interface PDFViewerScreenProps {
  route: PDFViewerRouteProp;
  navigation: any;
}

const PDFViewerScreen: React.FC<PDFViewerScreenProps> = ({ route }) => {
  const { uri } = route.params;

  const source = { uri, cache: true };

  return (
    <View style={styles.container}>
      <PDF
        source={source}
        style={styles.pdf}
        onLoadComplete={(numberOfPages, filePath) => {
          console.log(`Loaded ${numberOfPages} pages from ${filePath}`);
        }}
        onPageChanged={(page, numberOfPages) => {
          console.log(`Current page: ${page}`);
        }}
        onError={(error) => {
          console.log('PDF load error:', error);
        }}
        onPressLink={(uri) => {
          console.log('Link pressed:', uri);
        }}
        scale={1.0} // initial zoom scale
        minScale={1.0}
        maxScale={3.0} // user can zoom 3x
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pdf: {
    flex: 1,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
});

export default PDFViewerScreen;
