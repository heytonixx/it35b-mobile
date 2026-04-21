import {
    IonButton,
    IonCard,
    IonContent,
    IonHeader,
    IonMenuButton,
    IonPage,
    IonTitle,
    IonToolbar}
from "@ionic/react";

const Favorite: React.FC = () => {
    const game = [
        {name :'Pokemon Yellow'},
        {name :'Mega Man X'}
        {name :'The Legend of Zelda'},
        {name :'Pac-Man'},
        {name :'Super Mario World'}
        ]

    return (
        <IonPage>
                <IonHeader>
                <IonToolbar>

                    <IonButtons ="start" />
                    <IonMenuButton></IonMenuButton>
                    </IonButtons>

                    <IonTitle>
                        Template

                    </IonTitle>

                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>

                <Ionlist>
                    {game.map((item, index) => (
                            <IonCard key={index}>
  <img alt="Silhouette of mountains" src="https://ionicframework.com/docs/img/demos/card-media.png" />
  <IonCardHeader>
    <IonCardTitle>(item,index)</IonCardTitle>
    <IonCardSubtitle>Card Subtitle</IonCardSubtitle>
  </IonCardHeader>

  <ion-card-content>
    Here's a small text description for the card content. Nothing more, nothing less.
   <IonGrid>
        <IonRow>
            <IonIcon fill="clear" expand="full">
           </IonIcon icon = {ThumbsUpOutline}<IonIcon>
            <Ionlabel style = {{marginLeft: '5px'}}>Like</Ionlabel>
            <IonButton>
           </IonIcol>
            <IonIcon fill="clear" expand="full">
           </IonIcon icon = {chatboxOutline}<IonIcon>
            <Ionlabel style = {{marginLeft: '5px'}}>Comment</Ionlabel>
            <IonButton>
           </IonIcol>
           <IonCol>
           <IonIcon fill="clear" expand="full">
           </IonIcon icon = {shareOutline}<IonIcon>
            <Ionlabel style = {{marginLeft: '5px'}}>Share</Ionlabel>
            <IonButton>
           </IonIcol>
           <IonCol>
        </IonRow>
        </IonGrid>
        <Ioncard>   
                    ))}
                </Ionlist>
            </IonContent>
        </IonPage>
    );
};

export default Favorite;