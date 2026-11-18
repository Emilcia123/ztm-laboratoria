import {
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonThumbnail,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import './Tab1.css';

type Item = {
  src: string;
  text: string;
};

const items: Item[] = [
  { src: '/img/makowiec.jpg', text: 'Makowiec' },
  { src: '/img/pierogi.jpg', text: 'Pierogi' },
  { src: '/img/cynamonka.jpg', text: 'Cynamonka' },
  { src: '/img/sernik.jpg', text: 'Sernik' },
];

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Obrazki</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Obrazki</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonList>
          {items.map((image) => (
            <IonItem key={image.src}>
              <IonThumbnail slot="start">
                <img src={image.src} alt={image.text} loading="lazy" />
              </IonThumbnail>
              <IonLabel>{image.text}</IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;