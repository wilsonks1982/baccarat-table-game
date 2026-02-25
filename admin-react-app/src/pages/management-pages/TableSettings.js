import React from "react";
import { connect } from "react-redux";
import { applySpec } from "ramda";
import { tableSelector } from "../../store/selectors";

import { Formik, Field, Form } from "formik";
import {
  Container,
  Box,
  Center,
  Grid,
  GridItem,
  Heading,
  Button,
} from "@chakra-ui/react";

import {
  Input,
  FormControl,
  FormLabel,
  FormErrorMessage,
  FormHelperText,
} from "@chakra-ui/react";
import { LeftBox, RightBox } from "./user-management/style";

function validateName(value) {
  let error;
  if (!value) {
    error = "Name is required";
  }
  return error;
}

export const TableSettings = ({ table }) => {
  return (
    <Center bg="#A7D7C5" w="1920px" h="1200px" color="black">
      <LeftBox />
      <RightBox />
      <Grid
        templateAreas={`"header header header"
							"nav main navr"
							"nav footer navr"`}
        gridTemplateRows={"50px 1fr 30px"}
        gridTemplateColumns={"150px 1fr 150px"}
        // h='100%'
        // w='100%'
        gap="1"
        fontWeight="bold"
      >
        <GridItem pl="2" bg="#A7D7C5" area={"header"}></GridItem>
        <GridItem pl="2" bg="#A7D7C5" area={"nav"}></GridItem>
        <GridItem
          pl="10"
          pr="10"
          pt="10"
          pb="10"
          borderRadius="1%"
          bg="#F6FBF9"
          area={"main"}
          zIndex="10"
          h="900px"
          w="1140px"
        >
          <Heading as="h2" size="3xl" noOfLines={1} m="2">
            Game Settings
          </Heading>

          <Formik
            initialValues={{
              firstName: "",
              lastName: "",
              email: "",
            }}
            onSubmit={async (values) => {
              await new Promise((r) => setTimeout(r, 500));
              alert(JSON.stringify(values, null, 2));
            }}
          >
            {(props) => (
              <Form>
                <Field name="firstName" validate={validateName}>
                  {({ field, form }) => (
                    <FormControl
                      isInvalid={
                        form.errors.firstName && form.touched.firstName
                      }
                    >
                      <FormLabel htmlFor="firstName">First Name</FormLabel>
                      <Input {...field} id="firstName" placeholder="" />
                      <FormErrorMessage>
                        {form.errors.firstName}
                      </FormErrorMessage>
                    </FormControl>
                  )}
                </Field>

                <Field name="lastName">
                  {({ field, form }) => (
                    <FormControl>
                      <FormLabel htmlFor="lastName">Last Name</FormLabel>
                      <Input {...field} id="lastName" placeholder="" />
                    </FormControl>
                  )}
                </Field>

                <Field name="email">
                  {({ field, form }) => (
                    <FormControl>
                      <FormLabel htmlFor="email">Email</FormLabel>
                      <Input
                        {...field}
                        id="email"
                        type="email"
                        placeholder=""
                      />

                      <FormHelperText>
                        We'll never share your email.
                      </FormHelperText>
                    </FormControl>
                  )}
                </Field>

                <Button
                  mt={4}
                  colorScheme="teal"
                  isLoading={props.isSubmitting}
                  type="submit"
                >
                  Submit
                </Button>
              </Form>
            )}
          </Formik>
        </GridItem>
        <GridItem pl="2" bg="#A7D7C5" area={"footer"}></GridItem>
        <GridItem pl="2" bg="#A7D7C5" area={"navr"}></GridItem>
      </Grid>
    </Center>
  );
};

const mapStateToProps = applySpec({
  table: tableSelector,
});

const mapDispatchToProps = {};

export default connect(mapStateToProps, mapDispatchToProps)(TableSettings);
