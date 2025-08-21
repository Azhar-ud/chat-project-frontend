import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  ListGroup,
  Form,
  Button,
  Spinner,
  Image,
} from "react-bootstrap";
import { getMessages, sendMessage } from "../services/utils";
import PopUp from "./PopUp";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const Chat = () => {
  const [newMessage, setNewMessage] = useState("");
  const [show, setShow] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const queryClient = useQueryClient();

  const result = useQuery({
    queryKey: ["messages"],
    queryFn: getMessages,
  });

  const newMessageMutation = useMutation({
    mutationFn: ({ content, image }) => sendMessage(content, image),
    onMutate: () => {
      setNewMessage("");
      setPreview(null);
      setSelectedImage(null);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
      setNewMessage("");
      setPreview(null);
      setSelectedImage(null);
    },
  });

  const handleSendMessage = () => {
    if (!newMessage && !selectedImage) return;
    console.log(newMessage, selectedImage);
    newMessageMutation.mutate({
      content: newMessage,
      image: selectedImage,
    });
  };

  if (result.isLoading) {
    return (
      <Container className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" role="status" variant="primary" />
        <span className="ms-2">Loading messages...</span>
      </Container>
    );
  }

  const list = result.data.messages;

  return (
    <Container fluid className="d-flex flex-column  bg-light p-3">
      {/* Chat Messages */}
      <div className="flex-grow-1 overflow-auto mb-3">
        <ListGroup variant="flush">
          {list.map((m) => (
            <ListGroup.Item
              key={m.id}
              className="border-0 d-flex"
              style={{
                justifyContent: m.role === "user" ? "flex-end" : "flex-start",
              }}
            >
              <div
                className="d-flex flex-column"
                style={{
                  alignItems: m.role === "user" ? "flex-end" : "flex-start",
                }}
              >
                {m.image_url && (
                  <Image
                    src={m.image_url}
                    fluid
                    rounded
                    alt="Selected Image"
                    className="mb-2"
                    style={{ maxWidth: "150px" }}
                  />
                )}
                {m.content && (
                  <span
                    className={`px-3 py-2 rounded-pill ${
                      m.role === "user"
                        ? "bg-primary text-white"
                        : "bg-secondary text-white"
                    }`}
                  >
                    {m.content}
                  </span>
                )}
              </div>
            </ListGroup.Item>
          ))}
          <div />
        </ListGroup>
      </div>

      <Row className="align-items-center mt-3 w-100">
        {preview && (
          <Col xs={3}>
            <Image
              src={URL.createObjectURL(selectedImage)}
              fluid
              rounded
              alt="Selected Image"
              className="mb-3"
            />
          </Col>
        )}
        <Col xs={13} className="gap-1">
          <Form.Control
            as="textarea"
            rows={1}
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault(); // stop newline
                handleSendMessage();
              }
            }}
          />
        </Col>
        <Col xs={12} className="d-flex justify-content-between mt-2">
          <Button
            className="bg-primary text-white"
            variant="primary"
            onClick={() => setShow(true)}
          >
            Upload
          </Button>
          <Button variant="primary" onClick={handleSendMessage}>
            Send
          </Button>
        </Col>
      </Row>
      <PopUp
        show={show}
        setShow={setShow}
        setSelectedImage={setSelectedImage}
        setPreview={setPreview}
        preview={preview}
      />
    </Container>
  );
};

export default Chat;
