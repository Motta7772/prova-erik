import { StyleSheet } from "react-native";
import { theme } from "../theme"; 

export const formStyles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    padding: 20, 
    backgroundColor: theme.colors.background 
  },
  input: { 
    borderWidth: 1, 
    marginBottom: 10, 
    padding: 10, 
    borderRadius: 5, 
    borderColor: theme.colors.primary,
    backgroundColor: '#FFFFFF' 
  },
  button: { 
    marginTop: 10, 
    backgroundColor: theme.colors.primary, 
    padding: 10, 
    borderRadius: 5 
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  }
});