import React, { useState, useEffect } from 'react';
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, 
  IonButton, IonButtons, IonBackButton, IonText, IonBadge, IonIcon, IonAlert 
} from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import { getCreditEvaluations, removeCreditEvaluation, CreditEvaluation } from '../data/creditStorage';
import { createOutline, trashOutline, addCircleOutline } from 'ionicons/icons';
import './Consultas.css';

const Consultas: React.FC = () => {
  const navigate = useNavigate();
  const [evaluations, setEvaluations] = useState<CreditEvaluation[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showAlert, setShowAlert] = useState<boolean>(false);

  const loadData = () => {
    setEvaluations(getCreditEvaluations());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleEdit = (index: number) => {
    navigate(`/avaliar?edit=${index}`);
  };

  const confirmDelete = (index: number) => {
    setSelectedIndex(index);
    setShowAlert(true);
  };

  const handleDelete = () => {
    if (selectedIndex !== null) {
      removeCreditEvaluation(selectedIndex);
      setSelectedIndex(null);
      loadData();
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" text="Voltar" />
          </IonButtons>
          <IonTitle>Histórico de Consultas</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <div className="consultas-container">
          <div className="top-bar ion-margin-bottom">
            <IonButton color="success" routerLink="/avaliar">
              <IonIcon slot="start" icon={addCircleOutline} />
              Nova Avaliação
            </IonButton>
          </div>

          {evaluations.length === 0 ? (
            <IonCard>
              <IonCardContent className="ion-text-center">
                <IonText color="medium">
                  <h3>Nenhuma consulta registrada no LocalStorage.</h3>
                  <p>Realize uma nova avaliação para visualizar o Score do cliente.</p>
                </IonText>
                <IonButton color="primary" routerLink="/avaliar" className="ion-margin-top">
                  Realizar Primeira Consulta
                </IonButton>
              </IonCardContent>
            </IonCard>
          ) : (
            evaluations.map((item, index) => (
              <IonCard key={index} className="consulta-card">
                <IonCardHeader>
                  <div className="card-header-row">
                    <div>
                      <IonCardTitle color="light">{item.name}</IonCardTitle>
                      <IonCardSubtitle color="medium">{item.email} • {item.dataConsulta}</IonCardSubtitle>
                    </div>
                    <IonBadge color={item.status === 'APROVADO' ? 'success' : 'danger'} className="status-badge">
                      {item.status} ({item.score} pts)
                    </IonBadge>
                  </div>
                </IonCardHeader>

                <IonCardContent>
                  <div className="details-grid">
                    <p><strong>Renda:</strong> R$ {item.renda.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                    <p><strong>Idade:</strong> {item.idade} anos</p>
                    <p><strong>Emprego:</strong> {item.tempoEmprego} ano(s)</p>
                    <p><strong>Restrição SPC:</strong> {item.restricao === 1 ? 'Sim (Negativado)' : 'Não'}</p>
                    <p><strong>Comprometimento:</strong> {item.comprometimento}%</p>
                    <p><strong>Probabilidade Adimplência:</strong> {item.probabilidade}%</p>
                  </div>

                  <div className="card-actions ion-margin-top">
                    <IonButton size="small" color="tertiary" fill="outline" onClick={() => handleEdit(index)}>
                      <IonIcon slot="start" icon={createOutline} />
                      Editar
                    </IonButton>
                    <IonButton size="small" color="danger" fill="clear" onClick={() => confirmDelete(index)}>
                      <IonIcon slot="start" icon={trashOutline} />
                      Excluir
                    </IonButton>
                  </div>
                </IonCardContent>
              </IonCard>
            ))
          )}

          <IonAlert
            isOpen={showAlert}
            onDidDismiss={() => setShowAlert(false)}
            header="Confirmar Exclusão"
            message="Deseja realmente remover esta consulta do histórico?"
            buttons={[
              { text: 'Cancelar', role: 'cancel' },
              { text: 'Remover', role: 'destructive', handler: handleDelete }
            ]}
          />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Consultas;
