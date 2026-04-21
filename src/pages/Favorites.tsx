import {
    IonButton,
    IonContent,
    IonHeader,
    IonMenuButton,
    IonPage,
    IonTitle,
    IonToolbar}
from "@ionic/react";

const Favorite: React.FC = () => {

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
                <h1>Favorite</h1>
            </IonContent>
        </IonPage>
    );
};

export default Favorite;