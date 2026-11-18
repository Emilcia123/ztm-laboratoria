import { useState } from 'react';
import {
  IonButton,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonPage,
  IonRow,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import '@ionic/react/css/ionic-swiper.css';
import './Tab3.css';

const Tab3: React.FC = () => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [disablePrev, setDisablePrev] = useState(true);
  const [disableNext, setDisableNext] = useState(false);

  const slideChange = (s: SwiperType) => {
    setDisablePrev(s.isBeginning);
    setDisableNext(s.isEnd);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Pokaz slajdów</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Pokaz slajdów</IonTitle>
          </IonToolbar>
        </IonHeader>

      <Swiper
          className="slajdy"
          initialSlide={0}
          speed={300}
          onSwiper={setSwiper}
          onSlideChange={slideChange}
        >
          <SwiperSlide>
            <div style={{ textAlign: 'center' }}>
              <img src="/img/makowiec.jpg" alt="Makowiec" style={{ height: '220px', borderRadius: '12px' }} />
              <h3>Makowiec</h3>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div style={{ textAlign: 'center' }}>
              <img src="/img/pierogi.jpg" alt="Pierogi" style={{ height: '220px', borderRadius: '12px' }} />
              <h3>Pierogi</h3>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div style={{ textAlign: 'center' }}>
              <img src="/img/cynamonka.jpg" alt="Cynamonka" style={{ height: '220px', borderRadius: '12px' }} />
              <h3>Cynamonka</h3>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div style={{ textAlign: 'center' }}>
              <img src="/img/sernik.jpg" alt="Sernik" style={{ height: '220px', borderRadius: '12px' }} />
              <h3>Sernik</h3>
            </div>
          </SwiperSlide>
        </Swiper>

        <IonGrid>
          <IonRow>
            <IonCol>
              <IonButton
                expand="block"
                disabled={disablePrev}
                onClick={() => swiper?.slidePrev()}
              >
                PREV
              </IonButton>
            </IonCol>
            <IonCol>
              <IonButton
                expand="block"
                disabled={disableNext}
                onClick={() => swiper?.slideNext()}
              >
                NEXT
              </IonButton>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;