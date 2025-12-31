import { Button } from "../components/ui/Button"
import { Save, CircleX, TriangleAlert } from 'lucide-react';

export const AdminDashboard = () => {
    return (
        <div>
            <h1>Panel Admin - Création de QCM</h1>
            <div className="flex gap-4 p-4">
                <Button variant="primary">
                    <Save className="text-white"></Save>
                    <span className="font-bold text-lg">Sauvegarder</span>
                </Button>
                <Button variant="secondary">
                    <CircleX></CircleX>
                    <span>Annuler</span>
                </Button>
                <Button variant="danger">
                    <TriangleAlert></TriangleAlert>
                    <span>Supprimer</span>
                </Button>
            </div>
        </div>
    )
}