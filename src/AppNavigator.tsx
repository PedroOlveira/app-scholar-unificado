import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createDrawerNavigator } from "@react-navigation/drawer";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

import { useAuth } from "./contexts/AuthContext";
import { RootStackParamList, DrawerParamList } from "./types/navigation";

import Login from "./screens/Login";
import Home from "./screens/Home";
import Students from "./screens/Students";
import Disciplines from "./screens/Disciplines";
import Professors from "./screens/Professors";
import Bulletin from "./screens/Bulletin";

import Orientation from "./screens/Orientation";
import FlexDirection from "./screens/FlexDirection";
import NamesList from "./screens/NamesList";
import Youtube from "./screens/Youtube";
import Call from "./screens/Call";
import Instagram from "./screens/Instagram";
import ContactsList from "./screens/ContactsList";
import Gallery from "./screens/Gallery";
import VideoRecorder from "./screens/VideoRecorder";

// Novas telas do módulo de lançamento de notas
import TeacherDisciplines from "./screens/TeacherDisciplines";
import LaunchGrades from "./screens/LaunchGrades";

const Stack = createNativeStackNavigator<RootStackParamList>();
const Drawer = createDrawerNavigator<DrawerParamList>();

function AppDrawer() {
  const { user } = useAuth();
  const role = user?.role;

  const iconMap: Record<keyof DrawerParamList, string> = {
    Home: "home",
    Bulletin: "assignment",
    Students: "people",
    Disciplines: "menu-book",
    Professors: "school",

    Orientation: "screen-rotation",
    FlexDirection: "view-column",
    NamesList: "format-list-bulleted",
    Youtube: "ondemand-video",
    Call: "call",
    Instagram: "camera-alt",
    Contacts: "contacts",
    Gallery: "photo-library",
    VideoRecorder: "videocam",

    TeacherDisciplines: "grading",
    LaunchGrades: "edit",
  };

  return (
    <Drawer.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerTitleAlign: "center",
        drawerIcon: ({ color, size }) => {
          const iconName = iconMap[route.name as keyof DrawerParamList] || "menu";
          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Drawer.Screen name="Home" component={Home} options={{ title: "Início" }} />
      <Drawer.Screen name="Bulletin" component={Bulletin} options={{ title: "Boletim" }} />

      {(role === "admin" || role === "professor") && (
        <>
          <Drawer.Screen name="Students" component={Students} options={{ title: "Alunos" }} />
          <Drawer.Screen
            name="Disciplines"
            component={Disciplines}
            options={{ title: "Disciplinas" }}
          />
        </>
      )}

      {role === "admin" && (
        <Drawer.Screen
          name="Professors"
          component={Professors}
          options={{ title: "Professores" }}
        />
      )}

      {(role === "professor" || role === "admin") && (
        <Drawer.Screen
          name="TeacherDisciplines"
          component={TeacherDisciplines}
          options={{ title: "Lançar Notas" }}
        />
      )}

      {/* Tela de lançamento não precisa aparecer no menu */}
      <Drawer.Screen
        name="LaunchGrades"
        component={LaunchGrades}
        options={{ title: "Lançar Notas", drawerItemStyle: { display: "none" } }}
      />

      {/* Demais telas das listas 3 e 4 */}
      <Drawer.Screen
        name="Orientation"
        component={Orientation}
        options={{ title: "Orientation" }}
      />
      <Drawer.Screen
        name="FlexDirection"
        component={FlexDirection}
        options={{ title: "Flex Direction" }}
      />
      <Drawer.Screen
        name="NamesList"
        component={NamesList}
        options={{ title: "Lista de Nomes" }}
      />
      <Drawer.Screen name="Youtube" component={Youtube} options={{ title: "YouTube" }} />
      <Drawer.Screen
        name="Call"
        component={Call}
        options={{ title: "Chamada Telefônica" }}
      />
      <Drawer.Screen
        name="Instagram"
        component={Instagram}
        options={{ title: "Instagram Fatec" }}
      />
      <Drawer.Screen
        name="Contacts"
        component={ContactsList}
        options={{ title: "Contatos" }}
      />
      <Drawer.Screen
        name="Gallery"
        component={Gallery}
        options={{ title: "Galeria" }}
      />
      <Drawer.Screen
        name="VideoRecorder"
        component={VideoRecorder}
        options={{ title: "Vídeo" }}
      />
    </Drawer.Navigator>
  );
}

export function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name="Main" component={AppDrawer} />
        ) : (
          <Stack.Screen name="Login" component={Login} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
