
import React, { useRef, useState } from 'react';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCol,
  IonGrid,
  IonInput,
  IonItem,
  IonRow,
  IonText,
} from '@ionic/react';

const PoleCzworokata: React.FC = () => {
  const refA = useRef<HTMLIonInputElement>(null);
  const refB = useRef<HTMLIonInputElement>(null);
  const refC = useRef<HTMLIonInputElement>(null);
  const refD = useRef<HTMLIonInputElement>(null);
  const refAlfa = useRef<HTMLIonInputElement>(null);
  const refGamma = useRef<HTMLIonInputElement>(null);

  const [wynik, setWynik] = useState<string | null>(null);
  const [blad, setBlad] = useState<string | null>(null);

  const obliczPole = () => {
    setWynik(null);
    setBlad(null);

    const rawA = refA.current?.value;
    const rawB = refB.current?.value;
    const rawC = refC.current?.value;
    const rawD = refD.current?.value;
    const rawAlfa = refAlfa.current?.value;
    const rawGamma = refGamma.current?.value;

    if (
      rawA === '' || rawA == null ||
      rawB === '' || rawB == null ||
      rawC === '' || rawC == null ||
      rawD === '' || rawD == null ||
      rawAlfa === '' || rawAlfa == null ||
      rawGamma === '' || rawGamma == null
    ) {
      setBlad('Wypełnij wszystkie pola.');
      return;
    }

    const a = Number(rawA);
    const b = Number(rawB);
    const c = Number(rawC);
    const d = Number(rawD);
    const alfa = Number(rawAlfa);
    const gamma = Number(rawGamma);

    if (
      a <= 0 || b <= 0 || c <= 0 || d <= 0 ||
      ![a, b, c, d].every(Number.isFinite)
    ) {
      setBlad('Długości boków muszą być liczbami dodatnimi');
      return;
    }

    if (
      alfa <= 0 || alfa >= 360 ||
      gamma <= 0 || gamma >= 360 ||
      !Number.isFinite(alfa) || !Number.isFinite(gamma)
    ) {
      setBlad('Kąty muszą należeć do przedziału (0, 360)');
      return;
    }

    const s = (a + b + c + d) / 2;

    const katRadiany = ((alfa + gamma) / 2) * (Math.PI / 180);
    const cosKwadrat = Math.pow(Math.cos(katRadiany), 2);

    const podPierwiastkiem =
      (s - a) * (s - b) * (s - c) * (s - d) -
      a * b * c * d * cosKwadrat;

    if (podPierwiastkiem <= 0) {
      setBlad('Nie istnieje taki czworokąt');
      return;
    }

    const pole = Math.sqrt(podPierwiastkiem);
    setWynik(pole.toFixed(2));
  };

  const inputStyle = {
    '--background': '#fff7fa',
    '--border-radius': '10px',
    '--padding-start': '12px',
    '--padding-end': '12px',
    color: '#713c53',
  };

  return (
    <IonCard
      style={{
        maxWidth: '650px',
        margin: '25px auto',
        borderRadius: '26px',
        border: '1px solid #f3d5e1',
        boxShadow: '0 3px 12px rgba(190, 100, 140, 0.08)',
        background: '#ffffff',
      }}
    >
      <IonCardHeader style={{ background: '#fff0f5', padding: '22px' }}>
        <IonCardTitle
          style={{
            color: '#b64f7b',
            fontSize: '22px',
            fontWeight: '600',
            textAlign: 'center',
          }}
        >
          Pole czworokąta
        </IonCardTitle>
      </IonCardHeader>

      <IonCardContent style={{ padding: '20px' }}>
        <IonGrid>
          <IonRow>
            <IonCol size="12">
              <p style={{ color: '#713c53', fontSize: '13px', marginBottom: '5px' }}>
                Bok a
              </p>
              <IonItem lines="none" style={inputStyle}>
                <IonInput ref={refA} type="number" placeholder="Podaj bok a" />
              </IonItem>
            </IonCol>
          </IonRow>

          <IonRow>
            <IonCol size="12">
              <p style={{ color: '#713c53', fontSize: '13px', marginBottom: '5px' }}>
                Bok b
              </p>
              <IonItem lines="none" style={inputStyle}>
                <IonInput ref={refB} type="number" placeholder="Podaj bok b" />
              </IonItem>
            </IonCol>
          </IonRow>

          <IonRow>
            <IonCol size="12">
              <p style={{ color: '#713c53', fontSize: '13px', marginBottom: '5px' }}>
                Bok c
              </p>
              <IonItem lines="none" style={inputStyle}>
                <IonInput ref={refC} type="number" placeholder="Podaj bok c" />
              </IonItem>
            </IonCol>
          </IonRow>

          <IonRow>
            <IonCol size="12">
              <p style={{ color: '#713c53', fontSize: '13px', marginBottom: '5px' }}>
                Bok d
              </p>
              <IonItem lines="none" style={inputStyle}>
                <IonInput ref={refD} type="number" placeholder="Podaj bok d" />
              </IonItem>
            </IonCol>
          </IonRow>

          <IonRow>
            <IonCol size="12">
              <p style={{ color: '#713c53', fontSize: '13px', marginBottom: '5px' }}>
                Kąt α
              </p>
              <IonItem lines="none" style={inputStyle}>
                <IonInput
                  ref={refAlfa}
                  type="number"
                  placeholder="Podaj kąt α"
                />
              </IonItem>
              <IonText color="medium">
                <p style={{ fontSize: '12px', marginTop: '5px' }}>
                  Między bokami a i d
                </p>
              </IonText>
            </IonCol>
          </IonRow>

          <IonRow>
            <IonCol size="12">
              <p style={{ color: '#713c53', fontSize: '13px', marginBottom: '5px' }}>
                Kąt γ
              </p>
              <IonItem lines="none" style={inputStyle}>
                <IonInput
                  ref={refGamma}
                  type="number"
                  placeholder="Podaj kąt γ"
                />
              </IonItem>
              <IonText color="medium">
                <p style={{ fontSize: '12px', marginTop: '5px' }}>
                  Między bokami b i c
                </p>
              </IonText>
            </IonCol>
          </IonRow>

          <IonRow style={{ marginTop: '18px' }}>
            <IonCol size="12">
              <IonButton
                expand="block"
                onClick={obliczPole}
                style={{
                  '--background': '#d96b9a',
                  '--background-hover': '#c95889',
                  '--border-radius': '10px',
                  '--box-shadow': 'none',
                  fontWeight: '700',
                  height: '45px',
                }}
              >
                Oblicz pole
              </IonButton>
            </IonCol>
          </IonRow>
        </IonGrid>

        {wynik && (
          <div
            style={{
              marginTop: '15px',
              padding: '15px',
              background: '#fff0f5',
              borderRadius: '10px',
              textAlign: 'center',
            }}
          >
            <IonText style={{ color: '#b64f7b' }}>
              <h2 style={{ fontSize: '20px', margin: '0' }}>
                Pole czworokąta: {wynik}
              </h2>
            </IonText>
          </div>
        )}

        {blad && (
          <div
            style={{
              marginTop: '15px',
              padding: '12px',
              background: '#fff0f0',
              borderRadius: '10px',
              textAlign: 'center',
            }}
          >
            <IonText color="danger">
              <p style={{ margin: '0', fontSize: '14px' }}>
                {blad}
              </p>
            </IonText>
          </div>
        )}
      </IonCardContent>
    </IonCard>
  );
};

export default PoleCzworokata;
