import Octicons from '@expo/vector-icons/Octicons';
import { ReactNode } from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';

interface PropsContainer {
    children: ReactNode;
    stylesContainer?: StyleProp<ViewStyle>;
}

export const CardContainer = (props: PropsContainer) => {
    return (
        <View style={[
            {
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                padding: 14,
                backgroundColor: '#ffffffff',
                width: '100%',
                height: 84,
                borderRadius: 16,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                elevation: 3,
                flex: 1,
            },
            props.stylesContainer,]}>
            {props.children}
        </View>
    )
}

interface PropsIcon {
    name: React.ComponentProps<typeof Octicons>['name'];
    size?: number;
}

export const CardIcon = (props: PropsIcon) => {
    return (
        <View>
            <Octicons name={props.name} size={props.size} color="black" />
        </View>
    )
}

interface PropsBody {
    children: ReactNode
}

export const CardBody = (props: PropsBody) => {
    return (
        <View style={{ flex: 1, gap: 2 }}>
            {props.children}
        </View>
    )
}

interface PropsHeader {
    children: ReactNode;
}

export const CardHeader = (props: PropsHeader) => {
    return (
        <Text
            style={{
                fontSize: 18,
                fontWeight: '700',
                color: '#111827',
            }}
            numberOfLines={1}
        >
            {props.children}
        </Text>
    )
}

interface PropsContent {
    children: ReactNode
    stylesContent?: StyleProp<ViewStyle>;
}

export const CardContent = (props: PropsContent) => {
    return (
        <View style={props.stylesContent}>
            <Text style={{ fontSize: 14, color: '#4B5563' }}>
                {props.children}
            </Text>
        </View>
    )
}

interface PropsFooter {
    children: ReactNode;
}

export const CardFooter = (props: PropsFooter) => {
    return (
        <Text style={{ fontSize: 14, color: '#9CA3AF' }} numberOfLines={1}>
            {props.children}
        </Text>
    )
}

interface PropsCard {
    children: ReactNode;
}

export const Card = (props: PropsCard) => {
    return <View>{props.children}</View>
}

// Ejemplo de como usarlo

{/* <Card>
    <CardContainer
        stylesContainer={{
            height: 120,
        }}
    >
        <CardIcon
            name={
                item.role === 'admin'
                    ? 'dependabot'
                    : 'person'
            }
            size={32}
        />
        <CardBody>
            <CardHeader>
                ID: {item.id_user} -{' '}
                {item.first_name.toLocaleUpperCase()}{' '}
                {item.last_name.toLocaleUpperCase()}
            </CardHeader>
            <CardContent>
                <View>
                    <Text
                        style={{
                            marginTop: 5,
                            marginBottom: 5,
                        }}
                    >
                        {'@'}
                        {item.username}
                    </Text>
                    <Text style={{ marginBottom: 5 }}>
                        Rol: {item.role} · D:{' '}
                        {item.department} · M:{' '}
                        {item.num_machine}
                    </Text>
                </View>
            </CardContent>
            <CardFooter>
                Creado el:{' '}
                {new Date(
                    item.added_at
                ).toLocaleDateString()}{' '}
                {new Date(item.added_at).toLocaleTimeString(
                    [],
                    { hour: '2-digit', minute: '2-digit' }
                )}
            </CardFooter>
        </CardBody>
    </CardContainer>
</Card> */}

