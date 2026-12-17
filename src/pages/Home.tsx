import React, { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonButton,
  IonIcon,
  useIonViewWillEnter
} from '@ionic/react';
import { calculator, list, checkmarkCircle, closeCircle, people, statsChart } from 'ionicons/icons';
import { getCreditEvaluations } from '../data/creditStorage';
import './Home.css';

const Home: React.FC = () => {
  const [metrics, setMetrics] = useState({
    total: 0,
    aprovados: 0,
    recusados: 0,
    mediaScore: 0
  });

  // Atualiza as métricas dinamicamente toda vez que a tela for exibida
  useIonViewWillEnter(() => {
    const data = getCreditEvaluations();
    const total = data.length;
    const aprovados = data.filter(item => item.status === 'APROVADO').length;
    const recusados = data.filter(item => item.status === 'RECUSADO').length;
    const somaScore = data.reduce((acc, curr) => acc + curr.score, 0);
    const mediaScore = total > 0 ? Math.round(somaScore / total) : 0;

    setMetrics({ total, aprovados, recusados, mediaScore });
  });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Terminal de Crédito</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <div className="home-welcome">
          <h2>Bem-vindo ao Sistema de Avaliação</h2>
          <p>Visão geral das simulações de risco de crédito realizadas no sistema.</p>
        </div>

        {/* --- PAINEL DE MÉTRICAS / DASHBOARD --- */}
        <IonGrid>
          <IonRow>
            <IonCol size="6" sizeMd="3">
              <IonCard color="light">
                <IonCardHeader>
                  <IonCardSubtitle>Total</IonCardSubtitle>
                  <IonCardTitle>
                    <IonIcon icon={people} /> {metrics.total}
                  </IonCardTitle>
                </IonCardHeader>
              </IonCard>
            </IonCol>

            <IonCol size="6" sizeMd="3">
              <IonCard color="success">
                <IonCardHeader>
                  <IonCardSubtitle>Aprovados</IonCardSubtitle>
                  <IonCardTitle>
                    <IonIcon icon={checkmarkCircle} /> {metrics.aprovados}
                  </IonCardTitle>
                </IonCardHeader>
              </IonCard>
            </IonCol>

            <IonCol size="6" sizeMd="3">
              <IonCard color="danger">
                <IonCardHeader>
                  <IonCardSubtitle>Recusados</IonCardSubtitle>
                  <IonCardTitle>
                    <IonIcon icon={closeCircle} /> {metrics.recusados}
                  </IonCardTitle>
                </IonCardHeader>
              </IonCard>
            </IonCol>

            <IonCol size="6" sizeMd="3">
              <IonCard color="tertiary">
                <IonCardHeader>
                  <IonCardSubtitle>Score Médio</IonCardSubtitle>
                  <IonCardTitle>
                    <IonIcon icon={statsChart} /> {metrics.mediaScore} pts
                  </IonCardTitle>
                </IonCardHeader>
              </IonCard>
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* --- BOTÕES DE NAVEGAÇÃO RÁPIDA --- */}
        <div className="home-actions">
          <IonButton expand="block" routerLink="/avaliar" color="primary">
            <IonIcon slot="start" icon={calculator} />
            Nova Avaliação de Crédito
          </IonButton>

          <IonButton expand="block" fill="outline" routerLink="/consultas" color="secondary">
            <IonIcon slot="start" icon={list} />
            Consultar Histórico de Cadastros
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
