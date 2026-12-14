import React from 'react';
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, 
  IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, 
  IonButton, IonIcon, IonGrid, IonRow, IonCol 
} from '@ionic/react';
import { cardOutline, listOutline, analyticsOutline, checkmarkCircleOutline } from 'ionicons/icons';
import './Home.css';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Terminal de Crédito IA</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <div className="home-container">
          <IonCard className="hero-card">
            <IonCardHeader>
              <IonCardSubtitle color="tertiary">Análise Inteligente de Risco</IonCardSubtitle>
              <IonCardTitle color="light">Avaliação de Crédito Ponderada</IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <p>
                Sistema de simulação de concessão de crédito baseado em modelo preditivo de rede neural (Perceptron). 
                Avalie o perfil financeiro em tempo real e consulte o score de adimplência.
              </p>

              <IonGrid className="ion-no-padding ion-margin-top">
                <IonRow>
                  <IonCol size="12" sizeMd="6">
                    <IonButton expand="block" color="success" routerLink="/avaliar">
                      <IonIcon slot="start" icon={cardOutline} />
                      Nova Avaliação
                    </IonButton>
                  </IonCol>
                  <IonCol size="12" sizeMd="6">
                    <IonButton expand="block" color="medium" fill="outline" routerLink="/consultas">
                      <IonIcon slot="start" icon={listOutline} />
                      Histórico de Consultas
                    </IonButton>
                  </IonCol>
                </IonRow>
              </IonGrid>
            </IonCardContent>
          </IonCard>

          <div className="features-grid">
            <IonCard>
              <IonCardHeader>
                <IonIcon icon={analyticsOutline} color="secondary" style={{ fontSize: '32px' }} />
                <IonCardTitle style={{ fontSize: '1.1rem' }}>Algoritmo Ponderado</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                Análise com 6 parâmetros: Renda, Idade, Tempo de Trabalho, Restrição SPC/Serasa, Comprometimento e Histórico.
              </IonCardContent>
            </IonCard>

            <IonCard>
              <IonCardHeader>
                <IonIcon icon={checkmarkCircleOutline} color="success" style={{ fontSize: '32px' }} />
                <IonCardTitle style={{ fontSize: '1.1rem' }}>Decisão Instantânea</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                Gera Score de 0 a 1000 com probabilidade de adimplência e recomendação imediata de aprovação.
              </IonCardContent>
            </IonCard>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
