import React, { useState, useEffect } from 'react';
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
  IonItem, IonInput, IonSelect, IonSelectOption, IonButton, 
  IonButtons, IonBackButton, IonIcon
} from '@ionic/react';
import { useNavigate, useLocation } from 'react-router-dom';
import { saveCreditEvaluation, updateCreditEvaluation, getCreditEvaluations } from '../data/creditStorage';
import { calculatorOutline, checkmarkDoneCircleOutline } from 'ionicons/icons';
import './Avaliar.css';

const Avaliar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const editParam = searchParams.get('edit');
  const editIndex = editParam !== null ? parseInt(editParam, 10) : null;
  const isEditing = editIndex !== null && !isNaN(editIndex);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [renda, setRenda] = useState<string>('');
  const [idade, setIdade] = useState<string>('');
  const [tempoEmprego, setTempoEmprego] = useState<string>('');
  const [restricao, setRestricao] = useState<number>(0);
  const [comprometimento, setComprometimento] = useState<string>('30');
  const [historico, setHistorico] = useState<number>(1);

  useEffect(() => {
    if (isEditing && editIndex !== null) {
      const list = getCreditEvaluations();
      if (list[editIndex]) {
        const item = list[editIndex];
        setName(item.name);
        setEmail(item.email);
        setRenda(item.renda.toString());
        setIdade(item.idade.toString());
        setTempoEmprego(item.tempoEmprego.toString());
        setRestricao(item.restricao);
        setComprometimento(item.comprometimento.toString());
        setHistorico(item.historico);
      }
    }
  }, [editIndex, isEditing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const evalData = {
      name,
      email,
      renda: parseFloat(renda) || 0,
      idade: parseInt(idade, 10) || 0,
      tempoEmprego: parseFloat(tempoEmprego) || 0,
      restricao: Number(restricao),
      comprometimento: parseFloat(comprometimento) || 0,
      historico: Number(historico)
    };

    if (isEditing && editIndex !== null) {
      updateCreditEvaluation(editIndex, evalData);
    } else {
      saveCreditEvaluation(evalData);
    }

    navigate('/consultas');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" text="Voltar" />
          </IonButtons>
          <IonTitle>{isEditing ? 'Editar Avaliação' : 'Nova Avaliação de Crédito'}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <div className="avaliar-container">
          <IonCard>
            <IonCardHeader>
              <IonCardTitle color="tertiary">
                {isEditing ? 'Atualizar Dados do Cliente' : 'Dados para Cálculo de Score'}
              </IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <form onSubmit={handleSubmit}>
                <IonItem>
                  <IonInput 
                    label="Nome do Cliente" 
                    labelPlacement="floating" 
                    type="text" 
                    placeholder="Ex: João da Silva" 
                    required 
                    value={name} 
                    onIonInput={(e) => setName(e.detail.value ?? '')} 
                  />
                </IonItem>

                <IonItem>
                  <IonInput 
                    label="E-mail" 
                    labelPlacement="floating" 
                    type="email" 
                    placeholder="Ex: joao@email.com" 
                    required 
                    value={email} 
                    onIonInput={(e) => setEmail(e.detail.value ?? '')} 
                  />
                </IonItem>

                <IonItem>
                  <IonInput 
                    label="Renda Mensal Bruta (R$)" 
                    labelPlacement="floating" 
                    type="number" 
                    placeholder="Ex: 4500" 
                    required 
                    value={renda} 
                    onIonInput={(e) => setRenda(e.detail.value ?? '')} 
                  />
                </IonItem>

                <IonItem>
                  <IonInput 
                    label="Idade (Anos)" 
                    labelPlacement="floating" 
                    type="number" 
                    placeholder="Ex: 35" 
                    required 
                    value={idade} 
                    onIonInput={(e) => setIdade(e.detail.value ?? '')} 
                  />
                </IonItem>

                <IonItem>
                  <IonInput 
                    label="Tempo de Emprego (Anos)" 
                    labelPlacement="floating" 
                    type="number" 
                    placeholder="Ex: 4" 
                    required 
                    value={tempoEmprego} 
                    onIonInput={(e) => setTempoEmprego(e.detail.value ?? '')} 
                  />
                </IonItem>

                <IonItem>
                  <IonSelect 
                    label="Restrição no SPC / Serasa" 
                    labelPlacement="floating" 
                    value={restricao} 
                    onIonChange={(e) => setRestricao(e.detail.value)}
                  >
                    <IonSelectOption value={0}>Não (Nome Limpo)</IonSelectOption>
                    <IonSelectOption value={1}>Sim (Negativado)</IonSelectOption>
                  </IonSelect>
                </IonItem>

                <IonItem>
                  <IonInput 
                    label="Comprometimento de Renda (%)" 
                    labelPlacement="floating" 
                    type="number" 
                    placeholder="Ex: 30" 
                    required 
                    value={comprometimento} 
                    onIonInput={(e) => setComprometimento(e.detail.value ?? '')} 
                  />
                </IonItem>

                <IonItem>
                  <IonSelect 
                    label="Histórico de Pagamentos" 
                    labelPlacement="floating" 
                    value={historico} 
                    onIonChange={(e) => setHistorico(e.detail.value)}
                  >
                    <IonSelectOption value={2}>Excelente (Sem atrasos)</IonSelectOption>
                    <IonSelectOption value={1}>Regular (Atrasos eventuais)</IonSelectOption>
                    <IonSelectOption value={0}>Ruim (Frequentes atrasos)</IonSelectOption>
                  </IonSelect>
                </IonItem>

                <div className="button-group ion-margin-top">
                  <IonButton expand="block" color="success" type="submit">
                    <IonIcon slot="start" icon={isEditing ? checkmarkDoneCircleOutline : calculatorOutline} />
                    {isEditing ? 'Salvar Alterações e Recalcular' : 'Calcular Score e Salvar'}
                  </IonButton>
                </div>
              </form>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Avaliar;
