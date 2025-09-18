#!/bin/bash

# Script de nettoyage et d'optimisation d'Appium entre les tests
# Nettoie les sessions orphelines, les processus bloqués et optimise l'environnement

set -e

echo "🧹 Début du nettoyage de l'environnement Appium..."

# Fonction pour afficher les messages avec timestamp
log_message() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1"
}

# Fonction pour tuer les processus Appium en cours
kill_appium_processes() {
    log_message "🔪 Arrêt des processus Appium en cours..."
    
    # Tuer tous les processus Appium
    pkill -f "appium" 2>/dev/null || true
    pkill -f "node.*appium" 2>/dev/null || true
    
    # Attendre que les processus se terminent proprement
    sleep 2
    
    # Force kill si nécessaire
    pkill -9 -f "appium" 2>/dev/null || true
    pkill -9 -f "node.*appium" 2>/dev/null || true
    
    log_message "✅ Processus Appium arrêtés"
}

# Fonction pour nettoyer les fichiers temporaires d'Appium
cleanup_temp_files() {
    log_message "🗂️  Nettoyage des fichiers temporaires..."
    
    # Nettoyer les logs d'Appium
    rm -rf ~/.appium/logs/* 2>/dev/null || true
    
    # Nettoyer les fichiers temporaires du système
    rm -rf /tmp/appium* 2>/dev/null || true
    rm -rf /tmp/*appium* 2>/dev/null || true
    
    # Nettoyer les sessions WebDriver
    rm -rf /tmp/webdriver* 2>/dev/null || true
    
    # Nettoyer les fichiers de cache Android (si présents)
    if [ -d "$HOME/.android" ]; then
        rm -rf "$HOME/.android/cache/*" 2>/dev/null || true
        rm -rf "$HOME/.android/avd/*.avd/cache/*" 2>/dev/null || true
    fi
    
    log_message "✅ Fichiers temporaires nettoyés"
}

# Fonction pour nettoyer les ports utilisés par Appium
cleanup_ports() {
    log_message "🔌 Libération des ports Appium..."
    
    # Ports par défaut d'Appium
    local ports=(4723 4724 4725 8200 8201 8202)
    
    for port in "${ports[@]}"; do
        # Trouver et tuer les processus utilisant ces ports
        lsof -ti :$port 2>/dev/null | xargs kill -9 2>/dev/null || true
    done
    
    log_message "✅ Ports libérés"
}

# Fonction pour optimiser l'environnement
optimize_environment() {
    log_message "⚡ Optimisation de l'environnement..."
    
    # Nettoyer les variables d'environnement potentiellement problématiques
    unset APPIUM_HOME 2>/dev/null || true
    unset APPIUM_TMP_DIR 2>/dev/null || true
    
    # S'assurer que les permissions sont correctes
    if [ -d ~/.appium ]; then
        chmod -R 755 ~/.appium 2>/dev/null || true
    fi
    
    log_message "✅ Environnement optimisé"
}

# Fonction pour vérifier l'état d'Appium après nettoyage
verify_cleanup() {
    log_message "🔍 Vérification de l'état après nettoyage..."
    
    # Vérifier qu'aucun processus Appium n'est en cours
    if pgrep -f "appium" >/dev/null 2>&1; then
        log_message "⚠️  Des processus Appium sont encore actifs"
        return 1
    fi
    
    # Vérifier que les ports principaux sont libres
    if lsof -i :4723 >/dev/null 2>&1; then
        log_message "⚠️  Le port 4723 est encore occupé"
        return 1
    fi
    
    log_message "✅ Nettoyage vérifié avec succès"
    return 0
}

# Fonction principale
main() {
    log_message "🚀 Démarrage du nettoyage Appium..."
    
    # Exécuter les étapes de nettoyage
    kill_appium_processes
    cleanup_ports
    cleanup_temp_files
    optimize_environment
    
    # Vérifier que le nettoyage s'est bien passé
    if verify_cleanup; then
        log_message "🎉 Nettoyage Appium terminé avec succès!"
        echo ""
        echo "✨ L'environnement Appium est maintenant propre et prêt pour les tests"
        exit 0
    else
        log_message "❌ Le nettoyage n'est pas complètement terminé"
        echo ""
        echo "⚠️  Certains processus ou ports peuvent encore être actifs"
        echo "   Vous pouvez relancer le script ou redémarrer votre machine"
        exit 1
    fi
}

# Gestion des options en ligne de commande
show_help() {
    echo "Usage: $0 [OPTIONS]"
    echo ""
    echo "Script de nettoyage et d'optimisation d'Appium entre les tests"
    echo ""
    echo "Options:"
    echo "  -h, --help     Affiche cette aide"
    echo "  -v, --verbose  Mode verbeux (par défaut)"
    echo "  -q, --quiet    Mode silencieux"
    echo ""
    echo "Exemples:"
    echo "  $0              # Nettoyage standard"
    echo "  $0 --quiet     # Nettoyage silencieux"
}

# Parse des arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -h|--help)
            show_help
            exit 0
            ;;
        -q|--quiet)
            exec >/dev/null 2>&1
            shift
            ;;
        -v|--verbose)
            # Mode verbeux par défaut
            shift
            ;;
        *)
            echo "Option inconnue: $1"
            show_help
            exit 1
            ;;
    esac
done

# Exécuter le script principal
main
